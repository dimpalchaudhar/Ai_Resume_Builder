import { Fragment, createElement } from 'react'

const HTML_MARKUP_PATTERN = /<\/?[a-z][\s\S]*>/i
const SAFE_URL_PATTERN = /^(?:https?:|mailto:|tel:)/i

export function hasHtmlMarkup(value) {
  return typeof value === 'string' && HTML_MARKUP_PATTERN.test(value)
}

export function stripHtmlTags(value) {
  const text = String(value ?? '')

  if (!text || !hasHtmlMarkup(text)) {
    return text
  }

  if (typeof document !== 'undefined') {
    const container = document.createElement('div')
    container.innerHTML = text
    return container.innerText || container.textContent || text
  }

  if (typeof DOMParser !== 'undefined') {
    const parsed = new DOMParser().parseFromString(`<div>${text}</div>`, 'text/html')
    return parsed.body?.textContent ?? text
  }

  return text.replace(/<[^>]*>/g, ' ')
}

export function safeText(value) {
  return stripHtmlTags(value).replace(/\s+/g, ' ').trim()
}

export function formatEducationMarks(item) {
  const marks = String(item?.marks ?? '').trim()

  if (!marks) {
    return ''
  }

  const marksType = String(item?.marksType ?? '').trim()

  if (marksType.toLowerCase() === 'percentage') {
    return `${marks}%`
  }

  return marksType ? `${marks} ${marksType}` : marks
}

export function formatDateRange(startDate, endDate, separator = ' - ') {
  const start = safeText(startDate)
  const end = safeText(endDate)

  if (start && end) {
    return `${start}${separator}${end}`
  }

  return start || end || ''
}

export function createContactLink(value, key) {
  const normalized = safeText(value)
  if (!normalized) {
    return null
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const urlPattern = /^(?:https?:\/\/)?[\w-]+(?:\.[\w-]+)+(?:[\w\-._~:/?#[\]@!$&'()*+,;=]*)?$/i

  if (emailPattern.test(normalized)) {
    return createElement(
      'a',
      {
        key,
        href: `mailto:${normalized}`,
        className: 'resume-link',
        target: '_blank',
        rel: 'noreferrer noopener',
      },
      normalized,
    )
  }

  if (urlPattern.test(normalized)) {
    const href = normalized.match(/^https?:\/\//i) ? normalized : `https://${normalized}`
    return createElement(
      'a',
      {
        key,
        href,
        className: 'resume-link',
        target: '_blank',
        rel: 'noreferrer noopener',
      },
      normalized,
    )
  }

  return normalized
}

export function getPersonalContactItems(personal = {}) {
  return [
    personal.email,
    personal.phone,
    personal.location,
    personal.website,
    personal.linkedin,
    personal.github,
  ]
}

export function formatContactLine(items, separator = ' | ') {
  const nodes = items
    .map((item, index) => createContactLink(item, `contact-${index}`))
    .filter(Boolean)

  return nodes.reduce((acc, node, index) => {
    if (index === 0) {
      return [node]
    }

    return [...acc, separator, node]
  }, [])
}

export function splitDelimitedText(value) {
  const text = safeText(value)

  if (!text) {
    return []
  }

  return text
    .split(/\s*(?:,|\/|\||•|·|;)\s*/)
    .map((segment) => segment.trim())
    .filter(Boolean)
}

export function formatDelimitedLine(value, separator = ' • ') {
  return splitDelimitedText(value).join(separator)
}

export function splitResumeBullets(value) {
  const text = safeText(value)

  if (!text) {
    return []
  }

  const normalized = text
    .replace(/[\u2022•·]/g, '\n')
    .replace(/\s*\|\s*/g, '\n')
    .replace(/\s*;\s*/g, '\n')
    .replace(/\s+[–—]\s+/g, '\n')

  const segments = normalized
    .split(/\n+/)
    .map((segment) => segment.replace(/^[-\u2022*]+/g, '').replace(/[.;:]+$/g, '').trim())
    .filter(Boolean)

  if (segments.length > 1) {
    return segments
  }

  const sentenceSegments =
    text.match(/[^.!?]+[.!?]?/g)?.map((segment) => segment.replace(/[.;:]+$/g, '').trim()).filter(Boolean) ?? []

  if (sentenceSegments.length > 1 && text.length > 90) {
    return sentenceSegments
  }

  return [text]
}

function sanitizeHref(value) {
  const href = String(value ?? '').trim()
  if (!href) {
    return ''
  }

  if (SAFE_URL_PATTERN.test(href)) {
    return href
  }

  try {
    const normalized = new URL(href, typeof window !== 'undefined' ? window.location.origin : 'https://example.com')
    return SAFE_URL_PATTERN.test(normalized.protocol) ? normalized.href : ''
  } catch {
    return ''
  }
}

function renderHtmlNode(node, key) {
  if (!node) {
    return null
  }

  if (node.nodeType === 3) {
    const normalized = String(node.textContent ?? '').replace(/\s+/g, ' ')
    if (!normalized) {
      return null
    }

    return normalized.trim() ? normalized : ' '
  }

  if (node.nodeType !== 1) {
    return null
  }

  const tagName = node.tagName.toLowerCase()

  if (tagName === 'script' || tagName === 'style' || tagName === 'iframe' || tagName === 'object' || tagName === 'embed') {
    return null
  }

  const children = Array.from(node.childNodes)
    .map((child, index) => renderHtmlNode(child, `${key}-${index}`))
    .filter((child) => child !== null && child !== undefined && child !== false)

  if (tagName === 'br') {
    return createElement('br', { key })
  }

  if (tagName === 'p') {
    return createElement('p', { key }, children.length ? children : '\u00a0')
  }

  if (tagName === 'ul' || tagName === 'ol' || tagName === 'li' || tagName === 'blockquote' || tagName === 'pre') {
    return createElement(tagName, { key }, children.length ? children : '\u00a0')
  }

  if (tagName === 'strong' || tagName === 'b') {
    return createElement('strong', { key }, children)
  }

  if (tagName === 'em' || tagName === 'i') {
    return createElement('em', { key }, children)
  }

  if (tagName === 'u' || tagName === 'code' || tagName === 'sub' || tagName === 'sup' || tagName === 'span') {
    return createElement(tagName, { key }, children)
  }

  if (tagName === 'a') {
    const href = sanitizeHref(node.getAttribute('href'))
    const props = {
      key,
      className: 'resume-link',
    }

    if (href) {
      props.href = href
      props.target = '_blank'
      props.rel = 'noreferrer noopener'
    }

    return createElement('a', props, children.length ? children : stripHtmlTags(node.textContent))
  }

  if (tagName === 'div' || tagName === 'section' || tagName === 'article' || tagName === 'header' || tagName === 'footer') {
    return createElement('div', { key }, children.length ? children : stripHtmlTags(node.textContent))
  }

  return createElement(Fragment, { key }, children.length ? children : stripHtmlTags(node.textContent))
}

export function renderResumeContent(value, className = '', itemClassName = '') {
  const raw = String(value ?? '').trim()

  if (!raw) {
    return null
  }

  if (hasHtmlMarkup(raw) && typeof DOMParser !== 'undefined') {
    const parsed = new DOMParser().parseFromString(`<div data-resume-html-root="true">${raw}</div>`, 'text/html')
    const root = parsed.body?.firstElementChild

    if (root) {
      const htmlNodes = Array.from(root.childNodes)
        .map((node, index) => renderHtmlNode(node, `resume-html-${index}`))
        .filter((node) => node !== null && node !== undefined && node !== false)

      if (htmlNodes.length) {
        return createElement(
          'div',
          {
            className: `template-rich-text template-narrative ${className}`.trim(),
          },
          htmlNodes,
        )
      }
    }
  }

  const bullets = splitResumeBullets(raw)

  if (bullets.length > 1) {
    return createElement(
      'ul',
      {
        className: `template-bullet-list template-narrative ${className}`.trim(),
      },
      bullets.map((bullet, index) =>
        createElement(
          'li',
          {
            key: `bullet-${index}`,
            className: itemClassName,
          },
          bullet,
        ),
      ),
    )
  }

  return createElement(
    'p',
    {
      className: `template-narrative ${className}`.trim(),
    },
    stripHtmlTags(raw),
  )
}
