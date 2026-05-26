import { formatDateRange, formatEducationMarks, safeText } from './templateUtils'
import { TemplateContactList, TemplateNarrative, TemplateSkillLine } from './resumeTemplatePrimitives'

function CompactSection({ title, eyebrow, children, className = '' }) {
  return (
    <section className={`compact-section ${className}`.trim()}>
      <div className="compact-section-head">
        {eyebrow ? <p className="compact-section-eyebrow">{eyebrow}</p> : null}
        <h2 className="compact-section-title">{title}</h2>
      </div>
      <div className="compact-section-body">{children}</div>
    </section>
  )
}

function CompactEntry({ title, subtitle, dates, children }) {
  return (
    <article className="compact-entry">
      <div className="compact-entry-rail" aria-hidden="true">
        <span className="compact-entry-dot" />
      </div>
      <div className="compact-entry-copy">
        <div className="compact-entry-head">
          <div className="compact-entry-title">
            <h3>{title}</h3>
            {subtitle ? <p>{subtitle}</p> : null}
          </div>
          {dates ? <span>{dates}</span> : null}
        </div>
        {children ? <div className="compact-entry-body">{children}</div> : null}
      </div>
    </article>
  )
}

function CompactTemplate({ resume, id = 'resume-preview', className = '' }) {
  const layoutVariant = resume.template === 'developer' ? 'developer' : 'standard'

  return (
    <div
      id={id}
      className={`resume-document template-compact compact-document compact-document-${layoutVariant} ${className}`.trim()}
    >
      <header className="compact-hero">
        <div className="compact-hero-copy">
          <p className="compact-hero-role">{safeText(resume.personal.role)}</p>
          <h1 className="compact-hero-name">{safeText(resume.personal.fullName)}</h1>
          <TemplateNarrative value={resume.summary} className="compact-hero-summary" />
        </div>

        <TemplateContactList personal={resume.personal} className="compact-contact-list" />
      </header>

      <div className="compact-shell">
        <main className="compact-main">
          <CompactSection title="Experience" eyebrow="Timeline" className="compact-main-section">
            {resume.experience.map((item, index) => (
              <CompactEntry
                key={`${item.company}-${index}`}
                title={safeText(item.role)}
                subtitle={safeText(item.company)}
                dates={formatDateRange(item.startDate, item.endDate)}
              >
                <TemplateNarrative value={item.highlights || item.description} className="compact-narrative" />
              </CompactEntry>
            ))}
          </CompactSection>

          <CompactSection title="Projects" eyebrow="Technical builds" className="compact-main-section">
            {resume.projects.map((item, index) => (
              <CompactEntry
                key={`${item.name}-${index}`}
                title={safeText(item.name)}
                subtitle={safeText(item.techStack)}
                dates={safeText(item.link)}
              >
                <TemplateNarrative value={item.description} className="compact-narrative" />
              </CompactEntry>
            ))}
          </CompactSection>
        </main>

        <aside className="compact-rail">
          <CompactSection title="Education" eyebrow="Academic background" className="compact-rail-section">
            {resume.education.map((item, index) => (
              <article key={`${item.school}-${index}`} className="compact-rail-entry">
                <h3 className="compact-rail-entry-title">
                  {formatEducationMarks(item)
                    ? `${safeText(item.degree)} (${formatEducationMarks(item)})`
                    : safeText(item.degree)}
                </h3>
                <p className="compact-rail-entry-meta">{safeText(item.school)}</p>
                <span className="compact-rail-entry-date">{formatDateRange(item.startDate, item.endDate)}</span>
                <TemplateNarrative value={item.details ?? item.description} className="compact-narrative" />
              </article>
            ))}
          </CompactSection>

          <CompactSection title="Skills" eyebrow="Toolkit" className="compact-rail-section">
            <TemplateSkillLine label="Languages" value={resume.skills.languages} className="compact-skill-line" />
            <TemplateSkillLine label="Frameworks" value={resume.skills.frameworks} className="compact-skill-line" />
            <TemplateSkillLine label="Tools" value={resume.skills.tools} className="compact-skill-line" />
            <TemplateSkillLine label="Soft Skills" value={resume.skills.soft} className="compact-skill-line" />
          </CompactSection>
        </aside>
      </div>
    </div>
  )
}

export default CompactTemplate
