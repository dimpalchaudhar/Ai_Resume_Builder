import { Link } from 'react-router-dom'
import ResumePreviewPanel from '@/components/preview/ResumePreviewPanel'

function PreviewPage() {
  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 rounded-[32px] border border-[var(--border-color)] bg-[linear-gradient(135deg,var(--surface-strong),var(--surface-alt))] p-6 shadow-[var(--card-shadow-strong)] sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-[var(--text-muted)]">
            Resume Preview
          </p>
          <h1 className="mt-2 font-display text-3xl tracking-tight">
            Review your final layout before exporting
          </h1>
          <p className="mt-2 max-w-2xl text-[var(--text-muted)]">
            Check spacing, readability, and template fit before sending your resume out.
          </p>
        </div>
        <Link to="/builder" className="secondary-button">
          Back to builder
        </Link>
      </section>
      <ResumePreviewPanel />
    </div>
  )
}

export default PreviewPage
