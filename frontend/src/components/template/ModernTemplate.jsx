import { formatDateRange, formatEducationMarks, safeText } from './templateUtils'
import {
  TemplateContactList,
  TemplateEntry,
  TemplateNarrative,
  TemplateSection,
  TemplateSkillLine,
} from './resumeTemplatePrimitives'

function ModernTemplate({ resume, id = 'resume-preview', className = '' }) {
  return (
    <div id={id} className={`resume-document template-modern modern-document ${className}`.trim()}>
      <header className="modern-hero">
        <div className="modern-hero-copy">
          <p className="modern-hero-role">{safeText(resume.personal.role)}</p>
          <h1 className="modern-hero-name">{safeText(resume.personal.fullName)}</h1>
          <TemplateNarrative value={resume.summary} className="modern-hero-summary" />
        </div>

        <div className="modern-hero-meta">
          <TemplateContactList personal={resume.personal} className="modern-contact-list" />
        </div>
      </header>

      <div className="modern-layout-grid">
        <main className="modern-layout-main">
          <TemplateSection title="Experience" eyebrow="Career history" className="modern-section">
            {resume.experience.map((item, index) => (
              <TemplateEntry
                key={`${item.company}-${index}`}
                title={safeText(item.role)}
                subtitle={safeText(item.company)}
                dates={formatDateRange(item.startDate, item.endDate)}
                className="modern-entry"
              >
                <TemplateNarrative value={item.highlights || item.description} className="modern-entry-narrative" />
              </TemplateEntry>
            ))}
          </TemplateSection>

          <TemplateSection title="Projects" eyebrow="Selected builds" className="modern-section">
            {resume.projects.map((item, index) => (
              <TemplateEntry
                key={`${item.name}-${index}`}
                title={safeText(item.name)}
                subtitle={safeText(item.techStack)}
                dates={safeText(item.link)}
                className="modern-entry"
              >
                <TemplateNarrative value={item.description} className="modern-entry-narrative" />
              </TemplateEntry>
            ))}
          </TemplateSection>
        </main>

        <aside className="modern-layout-rail">
          <TemplateSection title="Profile" eyebrow="Snapshot" className="modern-rail-section">
            <TemplateNarrative value={resume.summary} className="modern-rail-copy" />
          </TemplateSection>

          <TemplateSection title="Education" eyebrow="Academic background" className="modern-rail-section">
            {resume.education.map((item, index) => (
              <TemplateEntry
                key={`${item.school}-${index}`}
                title={
                  formatEducationMarks(item)
                    ? `${safeText(item.degree)} (${formatEducationMarks(item)})`
                    : safeText(item.degree)
                }
                subtitle={safeText(item.school)}
                dates={formatDateRange(item.startDate, item.endDate)}
                className="modern-rail-entry"
              >
                <TemplateNarrative value={item.details ?? item.description} className="modern-rail-narrative" />
              </TemplateEntry>
            ))}
          </TemplateSection>

          <TemplateSection title="Skills" eyebrow="Toolkit" className="modern-rail-section">
            <TemplateSkillLine label="Languages" value={resume.skills.languages} className="modern-rail-skill" />
            <TemplateSkillLine label="Frameworks" value={resume.skills.frameworks} className="modern-rail-skill" />
            <TemplateSkillLine label="Tools" value={resume.skills.tools} className="modern-rail-skill" />
            <TemplateSkillLine label="Soft Skills" value={resume.skills.soft} className="modern-rail-skill" />
          </TemplateSection>
        </aside>
      </div>
    </div>
  )
}

export default ModernTemplate
