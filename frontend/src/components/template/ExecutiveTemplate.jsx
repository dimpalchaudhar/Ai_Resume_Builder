import { formatDateRange, formatEducationMarks, safeText } from './templateUtils'
import { TemplateContactList, TemplateEntry, TemplateNarrative, TemplateSection } from './resumeTemplatePrimitives'

function ExecutiveTemplate({ resume, id = 'resume-preview', className = '' }) {
  return (
    <div id={id} className={`resume-document template-executive executive-document ${className}`.trim()}>
      <header className="executive-hero">
        <p className="executive-hero-role">{safeText(resume.personal.role)}</p>
        <h1 className="executive-hero-name">{safeText(resume.personal.fullName)}</h1>
        <TemplateContactList personal={resume.personal} className="executive-contact-list" />
        <TemplateNarrative value={resume.summary} className="executive-hero-summary" />
      </header>

      <TemplateSection title="Experience" eyebrow="Executive history" className="executive-section">
        {resume.experience.map((item, index) => (
          <TemplateEntry
            key={`${item.company}-${index}`}
            title={safeText(item.role)}
            subtitle={safeText(item.company)}
            dates={formatDateRange(item.startDate, item.endDate)}
            className="executive-entry"
          >
            <TemplateNarrative value={item.highlights || item.description} className="executive-narrative" />
          </TemplateEntry>
        ))}
      </TemplateSection>

      <TemplateSection title="Projects" eyebrow="Selected work" className="executive-section">
        {resume.projects.map((item, index) => (
          <TemplateEntry
            key={`${item.name}-${index}`}
            title={safeText(item.name)}
            subtitle={safeText(item.techStack)}
            dates={safeText(item.link)}
            className="executive-entry"
          >
            <TemplateNarrative value={item.description} className="executive-narrative" />
          </TemplateEntry>
        ))}
      </TemplateSection>

      <div className="executive-footgrid">
        <TemplateSection title="Education" eyebrow="Academic background" className="executive-footer-section">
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
              className="executive-footer-entry"
            >
              <TemplateNarrative value={item.details ?? item.description} className="executive-narrative" />
            </TemplateEntry>
          ))}
        </TemplateSection>

        <TemplateSection title="Skills" eyebrow="Core toolkit" className="executive-footer-section">
          <TemplateEntry title="Languages" subtitle={resume.skills.languages} className="executive-skill-entry" />
          <TemplateEntry title="Frameworks" subtitle={resume.skills.frameworks} className="executive-skill-entry" />
          <TemplateEntry title="Tools" subtitle={resume.skills.tools} className="executive-skill-entry" />
          <TemplateEntry title="Soft Skills" subtitle={resume.skills.soft} className="executive-skill-entry" />
        </TemplateSection>
      </div>
    </div>
  )
}

export default ExecutiveTemplate
