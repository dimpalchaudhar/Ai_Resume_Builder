import { formatDateRange, formatEducationMarks, safeText } from './templateUtils'
import { TemplateContactList, TemplateNarrative, TemplateSkillLine } from './resumeTemplatePrimitives'

function CreativeSection({ title, eyebrow, children, className = '' }) {
  return (
    <section className={`creative-section ${className}`.trim()}>
      <div className="creative-section-head">
        {eyebrow ? <p className="creative-section-eyebrow">{eyebrow}</p> : null}
        <h2 className="creative-section-title">{title}</h2>
      </div>
      <div className="creative-section-body">{children}</div>
    </section>
  )
}

function CreativeEntry({ title, subtitle, dates, children }) {
  return (
    <article className="creative-entry">
      <span className="creative-entry-marker" aria-hidden="true" />
      <div className="creative-entry-copy">
        <div className="creative-entry-head">
          <div className="creative-entry-title">
            <h3>{title}</h3>
            {subtitle ? <p>{subtitle}</p> : null}
          </div>
          {dates ? <span>{dates}</span> : null}
        </div>
        {children ? <div className="creative-entry-body">{children}</div> : null}
      </div>
    </article>
  )
}

function CreativeTemplate({ resume, id = 'resume-preview', className = '' }) {
  return (
    <div id={id} className={`resume-document template-creative creative-document ${className}`.trim()}>
      <header className="creative-hero">
        <div className="creative-hero-copy">
          <p className="creative-hero-role">{safeText(resume.personal.role)}</p>
          <h1 className="creative-hero-name">{safeText(resume.personal.fullName)}</h1>
          <TemplateNarrative value={resume.summary} className="creative-hero-summary" />
        </div>

        <TemplateContactList personal={resume.personal} className="creative-contact-list" />
      </header>

      <div className="creative-shell">
        <aside className="creative-rail">
          <CreativeSection title="Profile" eyebrow="Overview">
            <TemplateNarrative value={resume.summary} className="creative-rail-copy" />
          </CreativeSection>

          <CreativeSection title="Contact" eyebrow="Connect">
            <TemplateContactList personal={resume.personal} className="creative-rail-contact-list" />
          </CreativeSection>

          <CreativeSection title="Skills" eyebrow="Toolkit">
            <TemplateSkillLine label="Languages" value={resume.skills.languages} className="creative-skill-line" />
            <TemplateSkillLine label="Frameworks" value={resume.skills.frameworks} className="creative-skill-line" />
            <TemplateSkillLine label="Tools" value={resume.skills.tools} className="creative-skill-line" />
            <TemplateSkillLine label="Soft Skills" value={resume.skills.soft} className="creative-skill-line" />
          </CreativeSection>

          <CreativeSection title="Education" eyebrow="Academic background">
            {resume.education.map((item, index) => (
              <article key={`${item.school}-${index}`} className="creative-rail-entry">
                <h3 className="creative-rail-entry-title">
                  {formatEducationMarks(item)
                    ? `${safeText(item.degree)} (${formatEducationMarks(item)})`
                    : safeText(item.degree)}
                </h3>
                <p className="creative-rail-entry-meta">{safeText(item.school)}</p>
                <span className="creative-rail-entry-date">{formatDateRange(item.startDate, item.endDate)}</span>
              </article>
            ))}
          </CreativeSection>
        </aside>

        <main className="creative-main">
          <CreativeSection title="Experience" eyebrow="Career timeline" className="creative-main-section">
            {resume.experience.map((item, index) => (
              <CreativeEntry
                key={`${item.company}-${index}`}
                title={safeText(item.role)}
                subtitle={safeText(item.company)}
                dates={formatDateRange(item.startDate, item.endDate)}
              >
                <TemplateNarrative value={item.highlights || item.description} className="creative-narrative" />
              </CreativeEntry>
            ))}
          </CreativeSection>

          <CreativeSection title="Projects" eyebrow="Selected work" className="creative-main-section">
            {resume.projects.map((item, index) => (
              <CreativeEntry
                key={`${item.name}-${index}`}
                title={safeText(item.name)}
                subtitle={safeText(item.techStack)}
                dates={safeText(item.link)}
              >
                <TemplateNarrative value={item.description} className="creative-narrative" />
              </CreativeEntry>
            ))}
          </CreativeSection>
        </main>
      </div>
    </div>
  )
}

export default CreativeTemplate
