import {
  createContactLink,
  formatContactLine,
  formatDateRange,
  getPersonalContactItems,
  safeText,
} from './templateUtils'
import {
  TemplateEntry,
  TemplateNarrative,
  TemplateSection,
  TemplateSkillLine,
} from './resumeTemplatePrimitives'

function AtsSection({ title, eyebrow, children, className = '' }) {
  return (
    <TemplateSection
      title={title}
      eyebrow={eyebrow}
      className={`ats-section ${className}`.trim()}
      titleClassName="ats-section-title"
      eyebrowClassName="ats-section-eyebrow"
      bodyClassName="ats-section-body"
    >
      {children}
    </TemplateSection>
  )
}

function AtsCertificationEntry({ item, index }) {
  const name = safeText(item.name || item.title || item.certification || `Certification ${index + 1}`)
  const issuer = safeText(item.issuer || item.organization || item.provider)
  const credentialId = safeText(item.credentialId || item.credentialID || item.id)
  const details = safeText(item.details || item.description)
  const verificationUrl = safeText(item.url || item.link)
  const dates = formatDateRange(item.issueDate || item.date || item.startDate, item.expiryDate || item.validUntil || item.endDate)

  return (
    <TemplateEntry
      title={name}
      subtitle={issuer || credentialId ? [issuer, credentialId ? `ID: ${credentialId}` : ''].filter(Boolean).join(' | ') : ''}
      dates={dates}
      className="ats-entry ats-cert-entry"
    >
      {details ? <TemplateNarrative value={details} className="ats-narrative" /> : null}
      {verificationUrl ? (
        <p className="ats-cert-meta">
          Verification: {createContactLink(verificationUrl, `cert-${index}`)}
        </p>
      ) : null}
    </TemplateEntry>
  )
}

function AtsCorporateTemplate({ resume, id = 'resume-preview', className = '' }) {
  const certifications = Array.isArray(resume.certifications) ? resume.certifications : []

  return (
    <div id={id} className={`resume-document template-ats ats-document ${className}`.trim()}>
      <header className="ats-header">
        <p className="ats-role">{safeText(resume.personal.role)}</p>
        <h1 className="ats-name">{safeText(resume.personal.fullName)}</h1>
      </header>

      <AtsSection title="Contact Information" eyebrow="Header" className="ats-contact-section">
        <p className="ats-contact-line">{formatContactLine(getPersonalContactItems(resume.personal))}</p>
      </AtsSection>

      <AtsSection title="Education" eyebrow="Academic background" className="ats-education-section">
        {resume.education.map((item, index) => (
          <TemplateEntry
            key={`${item.school}-${index}`}
            title={
              safeText(item.degree) ||
              safeText(item.school) ||
              `Education ${index + 1}`
            }
            subtitle={safeText(item.school)}
            dates={formatDateRange(item.startDate, item.endDate)}
            className="ats-entry ats-education-entry"
          >
            <TemplateNarrative value={item.details ?? item.description} className="ats-narrative" />
          </TemplateEntry>
        ))}
      </AtsSection>

      <AtsSection title="Professional Profile" eyebrow="Summary" className="ats-summary-section">
        <TemplateNarrative value={resume.summary} className="ats-summary" />
      </AtsSection>

      <AtsSection title="Projects" eyebrow="Selected work" className="ats-projects-section">
        {resume.projects.map((item, index) => (
          <TemplateEntry
            key={`${item.name}-${index}`}
            title={safeText(item.name) || `Project ${index + 1}`}
            subtitle={safeText(item.techStack)}
            dates={safeText(item.link)}
            className="ats-entry ats-project-entry"
          >
            <TemplateNarrative value={item.description} className="ats-narrative" />
          </TemplateEntry>
        ))}
      </AtsSection>

      <AtsSection title="Technical Skills" eyebrow="Core toolkit" className="ats-skills-section">
        <TemplateSkillLine label="Languages" value={resume.skills.languages} className="ats-skill-line" />
        <TemplateSkillLine label="Frameworks" value={resume.skills.frameworks} className="ats-skill-line" />
        <TemplateSkillLine label="Tools" value={resume.skills.tools} className="ats-skill-line" />
        <TemplateSkillLine label="Competencies" value={resume.skills.soft} className="ats-skill-line" />
      </AtsSection>

      <AtsSection title="Experience" eyebrow="Career history" className="ats-experience-section">
        {resume.experience.map((item, index) => (
          <TemplateEntry
            key={`${item.company}-${index}`}
            title={safeText(item.role) || `Role ${index + 1}`}
            subtitle={safeText(item.company)}
            dates={formatDateRange(item.startDate, item.endDate)}
            className="ats-entry ats-experience-entry"
          >
            <TemplateNarrative value={item.highlights || item.description} className="ats-narrative" />
          </TemplateEntry>
        ))}
      </AtsSection>

      {certifications.length ? (
        <AtsSection title="Certifications" eyebrow="Credentials" className="ats-certifications-section">
          {certifications.map((item, index) => (
            <AtsCertificationEntry key={`${item.name || item.title || index}-${index}`} item={item} index={index} />
          ))}
        </AtsSection>
      ) : null}
    </div>
  )
}

export default AtsCorporateTemplate
