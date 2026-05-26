import { formatDateRange, formatEducationMarks, safeText, splitDelimitedText } from './templateUtils'
import {
  TemplateContactList,
  TemplateEntry,
  TemplateNarrative,
  TemplateSection,
  TemplateSkillLine,
} from './resumeTemplatePrimitives'

function hexToRgb(color) {
  if (typeof color !== 'string') {
    return null
  }

  const value = color.trim().replace('#', '')
  if (![3, 6].includes(value.length)) {
    return null
  }

  const expanded = value.length === 3 ? value.split('').map((segment) => segment + segment).join('') : value
  const red = Number.parseInt(expanded.slice(0, 2), 16)
  const green = Number.parseInt(expanded.slice(2, 4), 16)
  const blue = Number.parseInt(expanded.slice(4, 6), 16)

  if ([red, green, blue].some(Number.isNaN)) {
    return null
  }

  return { red, green, blue }
}

function tintColor(color, alpha) {
  const rgb = hexToRgb(color)
  if (!rgb) {
    return color
  }

  return `rgba(${rgb.red}, ${rgb.green}, ${rgb.blue}, ${alpha})`
}

function CustomTemplate({ resume, id = 'resume-preview', className = '' }) {
  const accentColor = resume.templateSettings?.accentColor || '#2563eb'
  const layout = ['split', 'sidebar', 'stacked'].includes(resume.templateSettings?.layout)
    ? resume.templateSettings.layout
    : 'split'

  const accentVars = {
    '--custom-accent': accentColor,
    '--custom-accent-soft': tintColor(accentColor, 0.14),
    '--custom-accent-faint': tintColor(accentColor, 0.06),
  }

  const focusItems = splitDelimitedText(resume.skills.frameworks).slice(0, 4)

  return (
    <div
      id={id}
      className={`resume-document template-custom custom-document custom-document-${layout} ${className}`.trim()}
      style={accentVars}
    >
      <header className="custom-hero">
        <div className="custom-hero-copy">
          <p className="custom-hero-role">{safeText(resume.personal.role)}</p>
          <h1 className="custom-hero-name">{safeText(resume.personal.fullName)}</h1>
          <TemplateNarrative value={resume.summary} className="custom-hero-summary" />
        </div>

        <div className="custom-hero-meta">
          <TemplateContactList personal={resume.personal} className="custom-contact-list" />
          <p className="custom-hero-focus">
            {focusItems.length ? focusItems.join(' \u2022 ') : safeText(resume.skills.frameworks)}
          </p>
        </div>
      </header>

      {layout === 'sidebar' ? (
        <div className="custom-shell custom-shell-sidebar">
          <aside className="custom-rail">
            <TemplateSection title="Contact" eyebrow="Connect" className="custom-rail-section">
              <TemplateContactList personal={resume.personal} className="custom-rail-contact-list" />
            </TemplateSection>

            <TemplateSection title="Skills" eyebrow="Toolkit" className="custom-rail-section">
              <TemplateSkillLine label="Languages" value={resume.skills.languages} className="custom-skill-line" />
              <TemplateSkillLine label="Frameworks" value={resume.skills.frameworks} className="custom-skill-line" />
              <TemplateSkillLine label="Tools" value={resume.skills.tools} className="custom-skill-line" />
              <TemplateSkillLine label="Soft Skills" value={resume.skills.soft} className="custom-skill-line" />
            </TemplateSection>

            <TemplateSection title="Education" eyebrow="Academic background" className="custom-rail-section">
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
                  className="custom-rail-entry"
                >
                  <TemplateNarrative value={item.details ?? item.description} className="custom-narrative" />
                </TemplateEntry>
              ))}
            </TemplateSection>
          </aside>

          <main className="custom-main custom-main-sidebar">
            <TemplateSection title="Experience" eyebrow="Career timeline" className="custom-main-section">
              {resume.experience.map((item, index) => (
                <TemplateEntry
                  key={`${item.company}-${index}`}
                  title={safeText(item.role)}
                  subtitle={safeText(item.company)}
                  dates={formatDateRange(item.startDate, item.endDate)}
                  className="custom-entry"
                >
                  <TemplateNarrative value={item.highlights || item.description} className="custom-narrative" />
                </TemplateEntry>
              ))}
            </TemplateSection>

            <TemplateSection title="Projects" eyebrow="Selected work" className="custom-main-section">
              {resume.projects.map((item, index) => (
                <TemplateEntry
                  key={`${item.name}-${index}`}
                  title={safeText(item.name)}
                  subtitle={safeText(item.techStack)}
                  dates={safeText(item.link)}
                  className="custom-entry"
                >
                  <TemplateNarrative value={item.description} className="custom-narrative" />
                </TemplateEntry>
              ))}
            </TemplateSection>
          </main>
        </div>
      ) : layout === 'stacked' ? (
        <div className="custom-shell custom-shell-stacked">
          <TemplateSection title="Summary" eyebrow="Professional snapshot" className="custom-stacked-section">
            <TemplateNarrative value={resume.summary} className="custom-summary" />
          </TemplateSection>

          <TemplateSection title="Experience" eyebrow="Timeline" className="custom-stacked-section">
            {resume.experience.map((item, index) => (
              <TemplateEntry
                key={`${item.company}-${index}`}
                title={safeText(item.role)}
                subtitle={safeText(item.company)}
                dates={formatDateRange(item.startDate, item.endDate)}
                className="custom-entry"
              >
                <TemplateNarrative value={item.highlights || item.description} className="custom-narrative" />
              </TemplateEntry>
            ))}
          </TemplateSection>

          <TemplateSection title="Projects" eyebrow="Selected work" className="custom-stacked-section">
            {resume.projects.map((item, index) => (
              <TemplateEntry
                key={`${item.name}-${index}`}
                title={safeText(item.name)}
                subtitle={safeText(item.techStack)}
                dates={safeText(item.link)}
                className="custom-entry"
              >
                <TemplateNarrative value={item.description} className="custom-narrative" />
              </TemplateEntry>
            ))}
          </TemplateSection>

          <div className="custom-stacked-grid">
            <TemplateSection title="Education" eyebrow="Academic background" className="custom-stacked-section">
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
                  className="custom-entry"
                >
                  <TemplateNarrative value={item.details ?? item.description} className="custom-narrative" />
                </TemplateEntry>
              ))}
            </TemplateSection>

            <TemplateSection title="Skills" eyebrow="Toolkit" className="custom-stacked-section">
              <TemplateSkillLine label="Languages" value={resume.skills.languages} className="custom-skill-line" />
              <TemplateSkillLine label="Frameworks" value={resume.skills.frameworks} className="custom-skill-line" />
              <TemplateSkillLine label="Tools" value={resume.skills.tools} className="custom-skill-line" />
              <TemplateSkillLine label="Soft Skills" value={resume.skills.soft} className="custom-skill-line" />
            </TemplateSection>
          </div>
        </div>
      ) : (
        <div className="custom-shell custom-shell-split">
          <main className="custom-main custom-main-split">
            <TemplateSection title="Summary" eyebrow="Professional snapshot" className="custom-split-section">
              <TemplateNarrative value={resume.summary} className="custom-summary" />
            </TemplateSection>

            <TemplateSection title="Experience" eyebrow="Career timeline" className="custom-split-section">
              {resume.experience.map((item, index) => (
                <TemplateEntry
                  key={`${item.company}-${index}`}
                  title={safeText(item.role)}
                  subtitle={safeText(item.company)}
                  dates={formatDateRange(item.startDate, item.endDate)}
                  className="custom-entry"
                >
                  <TemplateNarrative value={item.highlights || item.description} className="custom-narrative" />
                </TemplateEntry>
              ))}
            </TemplateSection>

            <TemplateSection title="Projects" eyebrow="Selected work" className="custom-split-section">
              {resume.projects.map((item, index) => (
                <TemplateEntry
                  key={`${item.name}-${index}`}
                  title={safeText(item.name)}
                  subtitle={safeText(item.techStack)}
                  dates={safeText(item.link)}
                  className="custom-entry"
                >
                  <TemplateNarrative value={item.description} className="custom-narrative" />
                </TemplateEntry>
              ))}
            </TemplateSection>
          </main>

          <aside className="custom-rail">
            <TemplateSection title="Contact" eyebrow="Connect" className="custom-rail-section">
              <TemplateContactList personal={resume.personal} className="custom-rail-contact-list" />
              <p className="custom-rail-note">Accent {accentColor}</p>
            </TemplateSection>

            <TemplateSection title="Education" eyebrow="Academic background" className="custom-rail-section">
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
                  className="custom-rail-entry"
                >
                  <TemplateNarrative value={item.details ?? item.description} className="custom-narrative" />
                </TemplateEntry>
              ))}
            </TemplateSection>

            <TemplateSection title="Skills" eyebrow="Toolkit" className="custom-rail-section">
              <TemplateSkillLine label="Languages" value={resume.skills.languages} className="custom-skill-line" />
              <TemplateSkillLine label="Frameworks" value={resume.skills.frameworks} className="custom-skill-line" />
              <TemplateSkillLine label="Tools" value={resume.skills.tools} className="custom-skill-line" />
              <TemplateSkillLine label="Soft Skills" value={resume.skills.soft} className="custom-skill-line" />
            </TemplateSection>
          </aside>
        </div>
      )}
    </div>
  )
}

export default CustomTemplate
