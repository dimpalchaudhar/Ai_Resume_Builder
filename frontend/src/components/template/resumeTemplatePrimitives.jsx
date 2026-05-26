import {
  createContactLink,
  getPersonalContactItems,
  renderResumeContent,
  splitDelimitedText,
} from './templateUtils'

export function TemplateSection({
  title,
  eyebrow,
  className = '',
  titleClassName = '',
  eyebrowClassName = '',
  bodyClassName = '',
  children,
}) {
  return (
    <section className={`template-section ${className}`.trim()}>
      <div className="template-section-head">
        {eyebrow ? <p className={`template-section-eyebrow ${eyebrowClassName}`.trim()}>{eyebrow}</p> : null}
        <h2 className={`template-section-title ${titleClassName}`.trim()}>{title}</h2>
      </div>
      <div className={`template-section-body ${bodyClassName}`.trim()}>{children}</div>
    </section>
  )
}

export function TemplateEntry({
  title,
  subtitle,
  dates,
  className = '',
  headClassName = '',
  bodyClassName = '',
  titleClassName = '',
  subtitleClassName = '',
  datesClassName = '',
  children,
}) {
  return (
    <article className={`template-entry ${className}`.trim()}>
      <div className={`template-entry-head ${headClassName}`.trim()}>
        <div className="template-entry-copy">
          <h3 className={titleClassName}>{title}</h3>
          {subtitle ? <p className={subtitleClassName}>{subtitle}</p> : null}
        </div>
        {dates ? <span className={datesClassName}>{dates}</span> : null}
      </div>
      {children ? <div className={`template-entry-body ${bodyClassName}`.trim()}>{children}</div> : null}
    </article>
  )
}

export function TemplateNarrative({ value, className = '', itemClassName = '' }) {
  return renderResumeContent(value, className, itemClassName)
}

export function TemplateSkillLine({ label, value, className = '' }) {
  const tokens = splitDelimitedText(value)

  return (
    <div className={`template-skill-line ${className}`.trim()}>
      <p className="template-skill-label">{label}</p>
      <p className="template-skill-value">{tokens.length ? tokens.join(' \u2022 ') : value}</p>
    </div>
  )
}

export function TemplateContactList({ personal, className = '', itemClassName = '' }) {
  const items = getPersonalContactItems(personal)
    .map((value, index) => ({ value, key: `contact-${index}` }))
    .filter((item) => String(item.value ?? '').trim())

  if (!items.length) {
    return null
  }

  return (
    <ul className={`template-contact-list ${className}`.trim()}>
      {items.map((item) => (
        <li key={item.key} className={itemClassName}>
          {createContactLink(item.value, item.key)}
        </li>
      ))}
    </ul>
  )
}
