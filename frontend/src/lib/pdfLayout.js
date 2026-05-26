export const PDF_PAGE_WIDTH_PX = 794
export const PDF_PAGE_HEIGHT_PX = 1123

export function measureElementBox(element) {
  if (!element) {
    return { width: 0, height: 0 }
  }

  return {
    width: Math.max(element.scrollWidth || 0, element.offsetWidth || 0, element.clientWidth || 0),
    height: Math.max(element.scrollHeight || 0, element.offsetHeight || 0, element.clientHeight || 0),
  }
}

export function calculatePdfFitScale(element, pageWidth = PDF_PAGE_WIDTH_PX, pageHeight = PDF_PAGE_HEIGHT_PX) {
  const { width, height } = measureElementBox(element)

  if (!width || !height) {
    return 1
  }

  return Math.min(1, pageWidth / width, pageHeight / height)
}

export function measurePdfAvailableArea(templateElement) {
  if (!templateElement) {
    return {
      width: PDF_PAGE_WIDTH_PX,
      height: PDF_PAGE_HEIGHT_PX,
    }
  }

  const computedStyle = window.getComputedStyle(templateElement)
  const paddingLeft = Number.parseFloat(computedStyle.paddingLeft || '0')
  const paddingRight = Number.parseFloat(computedStyle.paddingRight || '0')
  const paddingTop = Number.parseFloat(computedStyle.paddingTop || '0')
  const paddingBottom = Number.parseFloat(computedStyle.paddingBottom || '0')

  return {
    width: Math.max((templateElement.clientWidth || 0) - paddingLeft - paddingRight, 0),
    height: Math.max((templateElement.clientHeight || 0) - paddingTop - paddingBottom, 0),
  }
}
