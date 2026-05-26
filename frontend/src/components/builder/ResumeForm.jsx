import SectionCard from '@/components/layout/SectionCard'
import FormField from '@/components/builder/FormField'
import { useResume } from '@/context/ResumeContext'

function AiButton({ section, content, onApply }) {
  const { enhanceContent, enhancing } = useResume()

  return (
    <button
      type="button"
      onClick={() => enhanceContent({ section, content, onComplete: onApply })}
      className="rounded-full border border-[var(--brand)] px-3 py-2 text-sm font-medium text-[var(--brand)] transition hover:bg-[var(--brand-soft)] disabled:cursor-not-allowed disabled:opacity-60"
      disabled={enhancing}
    >
      {enhancing ? 'Enhancing...' : 'Enhance with AI'}
    </button>
  )
}

function ResumeForm() {
  const {
    currentResume,
    currentStep,
    updateField,
    updateArrayItem,
    addArrayItem,
    removeArrayItem,
    validationErrors,
  } = useResume()

  if (currentStep === 'personal') {
    return (
      <SectionCard title="Personal Information" description="These details appear at the top of your resume.">
        <div className="grid gap-4 md:grid-cols-2">
          <FormField
            label="Full name"
            value={currentResume.personal.fullName}
            onChange={(value) => updateField('personal.fullName', value)}
            placeholder="Your full name"
            error={validationErrors.fullName}
          />
          <FormField
            label="Target role"
            value={currentResume.personal.role}
            onChange={(value) => updateField('personal.role', value)}
            placeholder="Frontend Developer"
            error={validationErrors.role}
          />
          <FormField
            label="Email"
            type="email"
            value={currentResume.personal.email}
            onChange={(value) => updateField('personal.email', value)}
            placeholder="you@example.com"
            error={validationErrors.email}
          />
          <FormField
            label="Phone"
            value={currentResume.personal.phone}
            onChange={(value) => updateField('personal.phone', value)}
            placeholder="+91 00000 00000"
          />
          <FormField
            label="Location"
            value={currentResume.personal.location}
            onChange={(value) => updateField('personal.location', value)}
            placeholder="City, Country"
          />
          <FormField
            label="Website"
            value={currentResume.personal.website}
            onChange={(value) => updateField('personal.website', value)}
            placeholder="Portfolio URL"
          />
          <FormField
            label="LinkedIn"
            value={currentResume.personal.linkedin}
            onChange={(value) => updateField('personal.linkedin', value)}
            placeholder="LinkedIn profile URL"
          />
          <FormField
            label="GitHub"
            value={currentResume.personal.github}
            onChange={(value) => updateField('personal.github', value)}
            placeholder="GitHub profile URL"
          />
        </div>
      </SectionCard>
    )
  }

  if (currentStep === 'summary') {
    return (
      <SectionCard
        title="Professional Summary"
        description="Write a concise introduction that explains your value."
        actions={
          <AiButton
            section="summary"
            content={currentResume.summary}
            onApply={(value) => updateField('summary', value)}
          />
        }
      >
        <FormField
          label="Summary"
          value={currentResume.summary}
          onChange={(value) => updateField('summary', value)}
          placeholder="Summarize your experience and strengths"
          multiline
          rows={6}
          error={validationErrors.summary}
        />
      </SectionCard>
    )
  }

  if (currentStep === 'skills') {
    return (
      <SectionCard title="Skills" description="Group your skills so hiring managers can scan them quickly.">
        <div className="grid gap-4 md:grid-cols-2">
          <FormField
            label="Languages"
            value={currentResume.skills.languages}
            onChange={(value) => updateField('skills.languages', value)}
            placeholder="JavaScript, TypeScript"
          />
          <FormField
            label="Frameworks"
            value={currentResume.skills.frameworks}
            onChange={(value) => updateField('skills.frameworks', value)}
            placeholder="React, Express"
          />
          <FormField
            label="Tools"
            value={currentResume.skills.tools}
            onChange={(value) => updateField('skills.tools', value)}
            placeholder="Git, MongoDB, Figma"
          />
          <FormField
            label="Soft skills"
            value={currentResume.skills.soft}
            onChange={(value) => updateField('skills.soft', value)}
            placeholder="Communication, leadership"
          />
        </div>
      </SectionCard>
    )
  }

  if (currentStep === 'education') {
    return (
      <SectionCard
        title="Education"
        description="Add your degrees and relevant coursework."
      >
        <div className="space-y-5">
          {validationErrors.education ? (
            <p className="text-sm text-red-500">{validationErrors.education}</p>
          ) : null}

          {currentResume.education.map((item, index) => {
            const cgpaWarning =
              item.marksType === 'CGPA' &&
              item.marks &&
              Number.isFinite(Number(item.marks)) &&
              Number(item.marks) > 10

            return (
              <div
                key={`education-${index}`}
                className="rounded-[24px] border border-[var(--border-color)] bg-[var(--surface-alt)] p-4"
              >
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-display text-lg">Education {index + 1}</h3>
                  <button
                    type="button"
                    onClick={() => removeArrayItem('education', index)}
                    className="text-sm font-medium text-red-500"
                  >
                    Remove
                  </button>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <FormField
                    label="School"
                    value={item.school}
                    onChange={(value) => updateArrayItem('education', index, 'school', value)}
                    placeholder="Enter school"
                  />
                  <FormField
                    label="Degree"
                    value={item.degree}
                    onChange={(value) => updateArrayItem('education', index, 'degree', value)}
                    placeholder="Enter degree"
                  />
                  <FormField
                    label="Start date"
                    value={item.startDate}
                    onChange={(value) => updateArrayItem('education', index, 'startDate', value)}
                    placeholder="Enter start date"
                  />
                  <FormField
                    label="End date"
                    value={item.endDate}
                    onChange={(value) => updateArrayItem('education', index, 'endDate', value)}
                    placeholder="Enter end date"
                  />

                  <div className="space-y-3 md:col-span-2">
                    <span className="text-sm font-medium text-[var(--text-primary)]">Marks</span>
                    <div className="grid gap-3 sm:grid-cols-[minmax(0,1.4fr)_minmax(180px,0.7fr)]">
                      <input
                        type="number"
                        inputMode="decimal"
                        step="0.01"
                        value={item.marks}
                        onChange={(event) =>
                          updateArrayItem('education', index, 'marks', event.target.value)
                        }
                        placeholder="Enter marks"
                        className="form-input min-w-0 px-4 py-3 text-base"
                      />
                      <select
                        value={item.marksType}
                        onChange={(event) =>
                          updateArrayItem('education', index, 'marksType', event.target.value)
                        }
                        className="form-input min-w-0 px-4 py-3 text-base"
                      >
                        <option value="CGPA">CGPA</option>
                        <option value="Percentage">Percentage</option>
                        <option value="GPA">GPA</option>
                      </select>
                    </div>
                    {cgpaWarning ? (
                      <p className="text-sm text-amber-600">
                        CGPA usually stays on a 10-point scale. Please double-check this value.
                      </p>
                    ) : null}
                  </div>

                  <div className="md:col-span-2">
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <span className="text-sm font-medium">Details</span>
                      <AiButton
                        section="education.details"
                        content={item.details}
                        onApply={(value) => updateArrayItem('education', index, 'details', value)}
                      />
                    </div>
                    <FormField
                      label=""
                      value={item.details}
                      onChange={(value) => updateArrayItem('education', index, 'details', value)}
                      placeholder="Enter details"
                      multiline
                      rows={4}
                    />
                  </div>
                </div>
              </div>
            )
          })}

          <button
            type="button"
            onClick={() => addArrayItem('education')}
            className="rounded-full bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Add education
          </button>
        </div>
      </SectionCard>
    )
  }

  const sectionMap = {
    experience: {
      title: 'Experience',
      description: 'Highlight measurable work impact and strong action verbs.',
      fields: [
        ['company', 'Company'],
        ['role', 'Role'],
        ['startDate', 'Start date'],
        ['endDate', 'End date'],
        ['highlights', 'Key achievements'],
      ],
      buttonLabel: 'Add experience',
      error: validationErrors.experience,
      aiField: 'highlights',
    },
    education: {
      title: 'Education',
    },
    projects: {
      title: 'Projects',
      description: 'Showcase the work that best proves your skills.',
      fields: [
        ['name', 'Project name'],
        ['techStack', 'Tech stack'],
        ['link', 'Project link'],
        ['description', 'Impact and features'],
      ],
      buttonLabel: 'Add project',
      error: validationErrors.projects,
      aiField: 'description',
    },
    certifications: {
      title: 'Certifications',
      description:
        'Add professional certifications, licenses, and credentials that strengthen your ATS profile.',
      fields: [
        ['name', 'Certification name'],
        ['issuer', 'Issuing organization'],
        ['issueDate', 'Issue date'],
        ['expiryDate', 'Expiry date'],
        ['credentialId', 'Credential ID'],
        ['url', 'Verification URL'],
      ],
      buttonLabel: 'Add certification',
    },
  }

  const section = sectionMap[currentStep]
  const items = currentResume[currentStep]

  return (
    <SectionCard title={section.title} description={section.description}>
      <div className="space-y-5">
        {section.error ? <p className="text-sm text-red-500">{section.error}</p> : null}

        {items.map((item, index) => (
          <div
            key={`${currentStep}-${index}`}
            className="rounded-[24px] border border-[var(--border-color)] bg-[var(--surface-alt)] p-4"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-lg">
                {section.title.slice(0, -1)} {index + 1}
              </h3>
              <button
                type="button"
                onClick={() => removeArrayItem(currentStep, index)}
                className="text-sm font-medium text-red-500"
              >
                Remove
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {section.fields.map(([field, label]) => (
                <div
                  key={`${currentStep}-${index}-${field}`}
                  className={field === section.aiField ? 'md:col-span-2' : ''}
                >
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <span className="text-sm font-medium">{label}</span>
                    {field === section.aiField ? (
                      <AiButton
                        section={`${currentStep}.${field}`}
                        content={item[field]}
                        onApply={(value) => updateArrayItem(currentStep, index, field, value)}
                      />
                    ) : null}
                  </div>
                  <FormField
                    label=""
                    value={item[field]}
                    onChange={(value) => updateArrayItem(currentStep, index, field, value)}
                    placeholder={`Enter ${label.toLowerCase()}`}
                    multiline={field === section.aiField}
                    rows={4}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={() => addArrayItem(currentStep)}
          className="rounded-full bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
        >
          {section.buttonLabel}
        </button>
      </div>
    </SectionCard>
  )
}

export default ResumeForm
