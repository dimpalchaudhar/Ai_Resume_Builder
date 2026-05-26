import { measureElementBox } from './pdfLayout'

const OKLCH_REGEX = /oklch\(\s*([0-9.]+)(%)?\s+([0-9.]+)\s+([0-9.]+)(deg)?\s*\)/gi

const COLOR_PROPERTIES = [
  'color',
  'backgroundColor',
  'borderColor',
  'borderTopColor',
  'borderRightColor',
  'borderBottomColor',
  'borderLeftColor',
  'fill',
  'stroke',
  'textDecorationColor',
]

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max)
}

function srgbCompand(channel) {
  return channel <= 0.0031308
    ? channel * 12.92
    : 1.055 * Math.pow(channel, 1 / 2.4) - 0.055
}

function oklchToRgbString(lValue, cValue, hValue) {
  const L = clamp(lValue, 0, 1)
  const C = Math.max(cValue, 0)
  const h = (hValue * Math.PI) / 180
  const a = C * Math.cos(h)
  const b = C * Math.sin(h)
  const l = L + 0.3963377774 * a + 0.2158037573 * b
  const m = L - 0.1055613458 * a - 0.0638541728 * b
  const s = L - 0.0894841775 * a - 1.2914855480 * b
  const l_ = l * l * l
  const m_ = m * m * m
  const s_ = s * s * s
  const rLinear = 4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_
  const gLinear = -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_
  const bLinear = -0.0041960863 * l_ - 0.7034186147 * m_ + 1.7076147010 * s_

  const r = clamp(srgbCompand(clamp(rLinear, 0, 1)), 0, 1)
  const g = clamp(srgbCompand(clamp(gLinear, 0, 1)), 0, 1)
  const bFinal = clamp(srgbCompand(clamp(bLinear, 0, 1)), 0, 1)

  return `rgb(${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(bFinal * 255)})`
}

function normalizeOklchColor(value) {
  if (typeof value !== 'string' || !value.includes('oklch(')) {
    return value
  }

  return value.replace(OKLCH_REGEX, (_, rawL, percent, rawC, rawH) => {
    const L = percent === '%' ? parseFloat(rawL) / 100 : parseFloat(rawL)
    const C = parseFloat(rawC)
    const H = parseFloat(rawH)
    return oklchToRgbString(L, C, H)
  })
}

function injectDocumentStyles(clonedDocument) {
  const clonedHead = clonedDocument.head
  if (!clonedHead) {
    return
  }

  const inlineStyle = clonedDocument.createElement('style')
  let cssText = ''

  Array.from(document.styleSheets).forEach((sheet) => {
    try {
      Array.from(sheet.cssRules || []).forEach((rule) => {
        cssText += `${rule.cssText}\n`
      })
    } catch {
      // Ignore cross-origin stylesheets.
    }
  })

  if (cssText) {
    inlineStyle.textContent = cssText
    clonedHead.appendChild(inlineStyle)
    return
  }

  document.querySelectorAll('link[rel="stylesheet"], style').forEach((node) => {
    clonedHead.appendChild(node.cloneNode(true))
  })
}

function prepareCloneDocument(clonedDocument, clonedRoot) {
  if (clonedDocument?.documentElement) {
    clonedDocument.documentElement.classList.remove('dark')
    clonedDocument.documentElement.dataset.theme = 'light'
    clonedDocument.documentElement.style.setProperty('background-color', '#ffffff', 'important')
  }

  if (!clonedRoot) {
    return
  }

  clonedRoot.style.setProperty('-webkit-print-color-adjust', 'exact', 'important')
  clonedRoot.style.setProperty('print-color-adjust', 'exact', 'important')

  injectDocumentStyles(clonedDocument)
  clonedRoot.style.setProperty('height', 'auto', 'important')
  clonedRoot.style.setProperty('max-height', 'none', 'important')
  clonedRoot.style.setProperty('overflow', 'visible', 'important')
  clonedRoot.style.setProperty('overflow-x', 'visible', 'important')
  clonedRoot.style.setProperty('overflow-y', 'visible', 'important')

  const clonedSheet = clonedRoot.querySelector('#pdf-resume-document')
  if (clonedSheet instanceof HTMLElement) {
    clonedSheet.style.setProperty('height', 'auto', 'important')
    clonedSheet.style.setProperty('min-height', 'calc(297mm - 22mm)', 'important')
    clonedSheet.style.setProperty('overflow', 'visible', 'important')
    clonedSheet.style.setProperty('transform', 'none', 'important')
  }

  clonedRoot.querySelectorAll('a[href]').forEach((anchor) => {
    anchor.style.setProperty('color', '#2563eb', 'important')
    anchor.style.setProperty('-webkit-text-fill-color', '#2563eb', 'important')
    anchor.style.setProperty('text-decoration', 'underline', 'important')
  })
}

/** html2canvas cannot parse oklch(); normalize only color props, never layout. */
function fixOklchColors(sourceRoot, cloneRoot) {
  if (!sourceRoot || !cloneRoot) {
    return
  }

  const sourceNodes = [sourceRoot, ...sourceRoot.querySelectorAll('*')]
  const cloneNodes = [cloneRoot, ...cloneRoot.querySelectorAll('*')]

  sourceNodes.forEach((sourceNode, index) => {
    const cloneNode = cloneNodes[index]
    if (!cloneNode || !(cloneNode instanceof HTMLElement)) {
      return
    }

    const computed = window.getComputedStyle(sourceNode)

    COLOR_PROPERTIES.forEach((property) => {
      const value = computed[property]
      if (value && value.includes('oklch(')) {
        cloneNode.style.setProperty(
          property.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`),
          normalizeOklchColor(value),
        )
      }
    })
  })
}

function waitForLayout() {
  return new Promise((resolve) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(resolve)
    })
  })
}

function collectLinkTargets(root) {
  const rootRect = root.getBoundingClientRect()

  return Array.from(root.querySelectorAll('a[href]')).map((anchor) => {
    const anchorRect = anchor.getBoundingClientRect()

    return {
      href: anchor.href,
      left: anchorRect.left - rootRect.left,
      top: anchorRect.top - rootRect.top,
      width: anchorRect.width,
      height: anchorRect.height,
    }
  })
}

export async function downloadPDF(elementId, filename) {
  const sourceElement = document.getElementById(elementId)
  if (!sourceElement) {
    throw new Error('Resume template not found. Make sure the PDF template element exists before exporting.')
  }

  const style = window.getComputedStyle(sourceElement)
  if (style.display === 'none' || style.visibility === 'hidden') {
    throw new Error('Resume template must be visible before exporting.')
  }

  const { default: html2canvas } = await import('html2canvas')
  if (typeof html2canvas !== 'function') {
    throw new Error('PDF export library failed to load.')
  }

  const previewCanvas = sourceElement.closest('.resume-preview-canvas')
  const savedTransform = previewCanvas?.style.transform ?? ''
  const savedTransformOrigin = previewCanvas?.style.transformOrigin ?? ''
  const savedExportingAttr = sourceElement.getAttribute('data-exporting')

  if (previewCanvas) {
    previewCanvas.style.transform = 'none'
    previewCanvas.style.transformOrigin = 'top left'
  }

  sourceElement.setAttribute('data-exporting', 'true')

  if (document.fonts?.ready) {
    try {
      await document.fonts.ready
    } catch {
      // Continue even if the browser does not support font readiness.
    }
  }

  await waitForLayout()

  let canvas

  try {
    const exportContentElement = sourceElement.querySelector('#pdf-resume-document') || sourceElement
    const captureBounds = measureElementBox(exportContentElement)
    const linkTargets = collectLinkTargets(sourceElement)
    const exportScale = 300 / 96

    canvas = await html2canvas(sourceElement, {
      scale: Math.max(window.devicePixelRatio || 1, exportScale),
      backgroundColor: '#ffffff',
      useCORS: true,
      allowTaint: false,
      letterRendering: true,
      imageTimeout: 0,
      removeContainer: true,
      scrollX: 0,
      scrollY: 0,
      windowWidth: Math.max(
        captureBounds.width,
        sourceElement.scrollWidth,
        sourceElement.clientWidth,
        sourceElement.offsetWidth,
      ),
      windowHeight: Math.max(
        captureBounds.height,
        sourceElement.scrollHeight,
        sourceElement.clientHeight,
        sourceElement.offsetHeight,
      ),
      onclone: (clonedDocument, clonedRoot) => {
        prepareCloneDocument(clonedDocument, clonedRoot)
        fixOklchColors(sourceElement, clonedRoot)
      },
    })

    const jsPDFModule = await import('jspdf')
    const jsPDF = jsPDFModule.jsPDF || jsPDFModule.default || jsPDFModule
    const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' })
    const pageWidth = pdf.internal.pageSize.getWidth()
    const pageHeight = pdf.internal.pageSize.getHeight()
    const canvasWidth = canvas.width
    const canvasHeight = canvas.height
    const fitScale = Math.min(pageWidth / canvasWidth, pageHeight / canvasHeight)
    const renderWidth = canvasWidth * fitScale
    const renderHeight = canvasHeight * fitScale
    const offsetX = (pageWidth - renderWidth) / 2
    const offsetY = (pageHeight - renderHeight) / 2

    const pageData = canvas.toDataURL('image/png')
    pdf.addImage(pageData, 'PNG', offsetX, offsetY, renderWidth, renderHeight)

    const domToCanvas = canvasWidth / sourceElement.offsetWidth

    linkTargets
      .map((link) => ({
        ...link,
        left: link.left * domToCanvas,
        top: link.top * domToCanvas,
        width: link.width * domToCanvas,
        height: link.height * domToCanvas,
      }))
      .filter((link) => link.left + link.width > 0 && link.top + link.height > 0 && link.left < canvasWidth && link.top < canvasHeight)
      .forEach((link) => {
        const linkScale = fitScale * domToCanvas
        pdf.link(
          offsetX + link.left * linkScale,
          offsetY + link.top * linkScale,
          Math.max(link.width * linkScale, 1),
          Math.max(link.height * linkScale, 1),
          {
            url: link.href,
          },
        )
      })

    pdf.save(filename)
  } finally {
    if (previewCanvas) {
      previewCanvas.style.transform = savedTransform
      previewCanvas.style.transformOrigin = savedTransformOrigin
    }

    if (savedExportingAttr === null) {
      sourceElement.removeAttribute('data-exporting')
    } else {
      sourceElement.setAttribute('data-exporting', savedExportingAttr)
    }
  }
}

export const exportResumeAsPdf = downloadPDF
