import { formatDateRange, formatEducationMarks, safeText } from './templateUtils'
import { TemplateContactList, TemplateEntry, TemplateNarrative, TemplateSection } from './resumeTemplatePrimitives'

function MinimalTemplate({ resume, id = 'resume-preview', className = '' }) {
  const layoutVariant = resume.template === 'ats-friendly' || resume.template === 'simple-clean' ? resume.template : 'standard'

  return (
    <div
      id={id}
      className={`resume-document template-minimal minimal-document minimal-document-${layoutVariant} ${className}`.trim()}
    >
      <header className="minimal-hero">
        <p className="minimal-hero-role">{safeText(resume.personal.role)}</p>
        <h1 className="minimal-hero-name">{safeText(resume.personal.fullName)}</h1>
        <TemplateContactList personal={resume.personal} className="minimal-contact-list" />
        <TemplateNarrative value={resume.summary} className="minimal-hero-summary" />
      </header>

      <TemplateSection title="Summary" eyebrow="Professional snapshot" className="minimal-section">
        <TemplateNarrative value={resume.summary} className="minimal-summary" />
      </TemplateSection>

      <TemplateSection title="Experience" eyebrow="Career history" className="minimal-section">
        {resume.experience.map((item, index) => (
          <TemplateEntry
            key={`${item.company}-${index}`}
            title={safeText(item.role)}
            subtitle={safeText(item.company)}
            dates={formatDateRange(item.startDate, item.endDate)}
            className="minimal-entry"
          >
            <TemplateNarrative value={item.highlights || item.description} className="minimal-narrative" />
          </TemplateEntry>
        ))}
      </TemplateSection>

      <TemplateSection title="Projects" eyebrow="Selected work" className="minimal-section">
        {resume.projects.map((item, index) => (
          <TemplateEntry
            key={`${item.name}-${index}`}
            title={safeText(item.name)}
            subtitle={safeText(item.techStack)}
            dates={safeText(item.link)}
            className="minimal-entry"
          >
            <TemplateNarrative value={item.description} className="minimal-narrative" />
          </TemplateEntry>
        ))}
      </TemplateSection>

      <TemplateSection title="Education" eyebrow="Academic background" className="minimal-section">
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
            className="minimal-entry"
          >
            <TemplateNarrative value={item.details ?? item.description} className="minimal-narrative" />
          </TemplateEntry>
        ))}
      </TemplateSection>

      <TemplateSection title="Skills" eyebrow="Toolkit" className="minimal-section">
        <p className="minimal-skills-line">{resume.skills.languages}</p>
        <p className="minimal-skills-line">{resume.skills.frameworks}</p>
        <p className="minimal-skills-line">{resume.skills.tools}</p>
        <p className="minimal-skills-line">{resume.skills.soft}</p>
      </TemplateSection>
    </div>
  )
}

export default MinimalTemplate
