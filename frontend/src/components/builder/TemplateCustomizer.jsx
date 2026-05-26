import SectionCard from '@/components/layout/SectionCard'
import { useResume } from '@/context/ResumeContext'

const layoutOptions = [
  {
    id: 'split',
    label: 'Split layout',
    description: 'Balanced two-column structure with clean section flow.',
  },
  {
    id: 'sidebar',
    label: 'Sidebar',
    description: 'Bold left sidebar with compact details and a strong visual anchor.',
  },
  {
    id: 'stacked',
    label: 'Stacked',
    description: 'Single-column layout for a clean and readable resume.',
  },
]

function TemplateCustomizer() {
  const { currentResume, setCurrentResume, updateField } = useResume()
  const isCustom = currentResume.template === 'custom'
  const settings = currentResume.templateSettings || {
    accentColor: '#2563eb',
    layout: 'split',
  }

  function handleEnableCustom() {
    setCurrentResume((previous) => ({
      ...previous,
      template: 'custom',
      templateSettings: {
        accentColor: previous.templateSettings?.accentColor || '#2563eb',
        layout: previous.templateSettings?.layout || 'split',
      },
    }))
  }

  function handleAccentColorChange(color) {
    updateField('templateSettings.accentColor', color)
  }

  function handleLayoutChange(layout) {
    updateField('templateSettings.layout', layout)
  }

  return (
    <SectionCard
      title="Custom Template Designer"
      description="Switch to the custom template to choose your own color accent and layout style."
    >
      {!isCustom ? (
        <div className="space-y-4">
          <p className="text-sm text-[var(--text-muted)]">
            Use the custom template to design your resume with a unique accent color and page structure.
          </p>
          <button
            type="button"
            onClick={handleEnableCustom}
            className="rounded-full bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Start Custom Design
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <span className="text-sm font-medium text-[var(--text-primary)]">Accent color</span>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={settings.accentColor}
                  onChange={(event) => handleAccentColorChange(event.target.value)}
                  className="h-12 w-16 rounded-xl border border-[var(--border-color)] p-0"
                />
                <input
                  type="text"
                  value={settings.accentColor}
                  onChange={(event) => handleAccentColorChange(event.target.value)}
                  className="form-input w-full"
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-medium text-[var(--text-primary)]">Layout style</span>
                <span className="text-xs uppercase tracking-[0.24em] text-[var(--text-muted)]">
                  Currently: {settings.layout}
                </span>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {layoutOptions.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleLayoutChange(option.id)}
                    className={`rounded-3xl border p-4 text-left transition-all duration-200 ${
                      settings.layout === option.id
                        ? 'border-[var(--brand)] bg-[var(--brand-soft)] shadow-sm'
                        : 'border-[var(--border-color)] bg-[var(--surface-alt)] hover:border-[var(--brand)]'
                    }`}
                  >
                    <p className="font-medium">{option.label}</p>
                    <p className="mt-1 text-xs text-[var(--text-muted)]">{option.description}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[24px] border border-[var(--border-color)] bg-[var(--surface-alt)] p-4">
            <p className="text-sm text-[var(--text-muted)]">
              Your custom design choices are saved with the resume and shown in the live preview.
            </p>
          </div>
        </div>
      )}
    </SectionCard>
  )
}

export default TemplateCustomizer
