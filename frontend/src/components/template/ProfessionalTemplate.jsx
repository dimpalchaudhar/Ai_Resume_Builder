import { formatDateRange, formatEducationMarks, safeText } from './templateUtils'
import {
  TemplateContactList,
  TemplateEntry,
  TemplateNarrative,
  TemplateSection,
  TemplateSkillLine,
} from './resumeTemplatePrimitives'

function ProfessionalTemplate({ resume, id = 'resume-preview', className = '' }) {
  return (
    <div id={id} className={`resume-document template-professional professional-document ${className}`.trim()}>
      <header className="professional-hero">
        <div className="professional-hero-copy">
          <p className="professional-hero-role">{safeText(resume.personal.role)}</p>
          <h1 className="professional-hero-name">{safeText(resume.personal.fullName)}</h1>
          <TemplateNarrative value={resume.summary} className="professional-hero-summary" />
        </div>
        <TemplateContactList personal={resume.personal} className="professional-contact-list" />
      </header>

      <div className="professional-shell">
        <aside className="professional-rail">
          <TemplateSection title="Contact" eyebrow="Direct access" className="professional-rail-section">
            <TemplateContactList personal={resume.personal} className="professional-rail-contact-list" />
          </TemplateSection>

          <TemplateSection title="Education" eyebrow="Academic background" className="professional-rail-section">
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
                className="professional-rail-entry"
              >
                <TemplateNarrative value={item.details ?? item.description} className="professional-narrative" />
              </TemplateEntry>
            ))}
          </TemplateSection>

          <TemplateSection title="Skills" eyebrow="Toolkit" className="professional-rail-section">
            <TemplateSkillLine label="Languages" value={resume.skills.languages} className="professional-skill-line" />
            <TemplateSkillLine label="Frameworks" value={resume.skills.frameworks} className="professional-skill-line" />
            <TemplateSkillLine label="Tools" value={resume.skills.tools} className="professional-skill-line" />
            <TemplateSkillLine label="Soft Skills" value={resume.skills.soft} className="professional-skill-line" />
          </TemplateSection>
        </aside>

        <main className="professional-main">
          <TemplateSection title="Summary" eyebrow="Professional snapshot" className="professional-main-section">
            <TemplateNarrative value={resume.summary} className="professional-summary" />
          </TemplateSection>

          <TemplateSection title="Experience" eyebrow="Career history" className="professional-main-section">
            {resume.experience.map((item, index) => (
              <TemplateEntry
                key={`${item.company}-${index}`}
                title={safeText(item.role)}
                subtitle={safeText(item.company)}
                dates={formatDateRange(item.startDate, item.endDate)}
                className="professional-entry"
              >
                <TemplateNarrative value={item.highlights || item.description} className="professional-narrative" />
              </TemplateEntry>
            ))}
          </TemplateSection>

          <TemplateSection title="Projects" eyebrow="Selected work" className="professional-main-section">
            {resume.projects.map((item, index) => (
              <TemplateEntry
                key={`${item.name}-${index}`}
                title={safeText(item.name)}
                subtitle={safeText(item.techStack)}
                dates={safeText(item.link)}
                className="professional-entry"
              >
                <TemplateNarrative value={item.description} className="professional-narrative" />
              </TemplateEntry>
            ))}
          </TemplateSection>
        </main>
      </div>
    </div>
  )
}

export default ProfessionalTemplate
