import { ArrowLeft, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

function TemplateSelectionHeader() {
  return (
    <header className="flex flex-col gap-4 rounded-[32px] border border-slate-200 bg-white/90 px-5 py-4 shadow-[0_18px_45px_rgba(15,23,42,0.06)] backdrop-blur md:flex-row md:items-center md:justify-between md:px-6">
      <Link to="/" className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#2563eb,#4f46e5)] text-sm font-bold text-white shadow-[0_16px_32px_rgba(37,99,235,0.28)]">
          AI
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-500">
            AI Resume Builder
          </p>
          <div className="mt-1 flex items-center gap-2 text-sm text-slate-600">
            <Sparkles className="h-4 w-4 text-blue-600" />
            <span>Choose a template for your next resume</span>
          </div>
        </div>
      </Link>

      <Link
        to="/builder"
        className="inline-flex items-center justify-center gap-2 self-start rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to builder
      </Link>
    </header>
  )
}

export default TemplateSelectionHeader
