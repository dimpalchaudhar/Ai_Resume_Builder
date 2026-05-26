import { Link } from 'react-router-dom'
import ResumeForm from '@/components/builder/ResumeForm'
import StepSidebar from '@/components/builder/StepSidebar'
import TemplateCustomizer from '@/components/builder/TemplateCustomizer'
import ResumePreviewPanel from '@/components/preview/ResumePreviewPanel'
import { useResume } from '@/context/ResumeContext'

function BuilderPage() {
  const { currentResume, error, saveResume, saving } = useResume()

  async function handleSave() {
    await saveResume()
  }

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-[34px] border border-[var(--border-color)] bg-[linear-gradient(135deg,var(--surface-strong),var(--surface-alt))] p-6 shadow-[var(--card-shadow-strong)]">
        <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 rounded-full bg-[var(--brand-soft)] blur-3xl" />
        <div className="relative flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-[var(--text-muted)]">
              Resume Builder
            </p>
            <h1 className="mt-2 font-display text-3xl tracking-tight">
              {currentResume.personalInfo?.name || currentResume.personal.fullName || 'Untitled Resume'}
            </h1>
            <p className="mt-2 max-w-2xl text-[var(--text-muted)]">
              Shape every section with a cleaner workflow, refine content locally, and keep
              the final result export-ready.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={handleSave} className="primary-button" disabled={saving}>
              {saving ? 'Saving...' : 'Save Resume'}
            </button>
            <Link to="/preview" className="secondary-button">
              Open full preview
            </Link>
          </div>
        </div>
      </section>

      {error ? (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          {error}
        </div>
      ) : null}

      <TemplateCustomizer />

      <div className="grid gap-6 xl:grid-cols-[280px_minmax(0,1fr)_420px]">
        <StepSidebar />
        <ResumeForm />
        <ResumePreviewPanel />
      </div>
    </div>
  )
}

export default BuilderPage
