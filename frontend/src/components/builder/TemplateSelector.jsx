import { useResume } from '@/context/ResumeContext'
import SectionCard from '@/components/layout/SectionCard'
import TemplateThumbnail from '@/components/template/TemplateThumbnail'

function TemplateSelector() {
  const { currentResume, setCurrentResume, templateOptions } = useResume()

  return (
    <SectionCard
      title="Template Gallery"
      description="Choose a polished resume style. Each card shows a miniature rendered resume page, not a wireframe."
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {templateOptions.map((template) => (
          <button
            key={template.id}
            type="button"
            onClick={() =>
              setCurrentResume((previous) => ({ ...previous, template: template.id }))
            }
            className={`group overflow-hidden rounded-[28px] border text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_rgba(15,23,42,0.12)] ${
              currentResume.template === template.id
                ? 'border-[var(--brand)] bg-[linear-gradient(180deg,var(--brand-soft),var(--surface))] shadow-[0_24px_48px_rgba(230,126,34,0.14)]'
                : 'border-[var(--border-color)] bg-[var(--surface-alt)] hover:border-[var(--brand)]'
            }`}
          >
            <div className="border-b border-[var(--border-color)] bg-[linear-gradient(180deg,rgba(255,255,255,0.8),transparent)] p-4">
              <div className="mb-3 flex items-center justify-between gap-3">
                <span className="rounded-full border border-[var(--border-color)] bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  Live Resume Preview
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                    currentResume.template === template.id
                      ? 'bg-[var(--brand)] text-white'
                      : 'bg-white text-[var(--text-muted)]'
                  }`}
                >
                  {template.type}
                </span>
              </div>
              <div className="rounded-[22px] bg-[linear-gradient(135deg,var(--brand-soft),transparent_70%)] p-3">
                <div className="rounded-[18px] border border-[var(--border-color)] bg-[var(--surface)] p-3 transition-transform duration-300 group-hover:scale-[1.02]">
                  <TemplateThumbnail id={template.id} />
                </div>
              </div>
            </div>
            <div className="space-y-2 p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="font-display text-lg text-[var(--text-primary)]">{template.name}</p>
                {currentResume.template === template.id ? (
                  <span className="rounded-full bg-[var(--brand)]/10 px-3 py-1 text-xs font-semibold text-[var(--brand)]">
                    Selected
                  </span>
                ) : (
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[var(--text-muted)]">
                    View
                  </span>
                )}
              </div>
              <p className="text-sm leading-6 text-[var(--text-muted)]">{template.description}</p>
            </div>
          </button>
        ))}
      </div>
    </SectionCard>
  )
}

export default TemplateSelector
