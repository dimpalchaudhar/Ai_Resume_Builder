import { LayoutGrid, SearchX } from 'lucide-react'

function TemplateEmptyState({ onReset }) {
  return (
    <div className="flex flex-col items-center rounded-[32px] border border-dashed border-slate-200 bg-white px-6 py-16 text-center shadow-[0_18px_38px_rgba(15,23,42,0.05)]">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-blue-600">
        <SearchX className="h-7 w-7" />
      </div>
      <h3 className="mt-5 text-2xl font-semibold tracking-tight text-slate-900">
        No templates match this category
      </h3>
      <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">
        This filter does not have any templates yet. Try a different category, or return to the
        full gallery to keep moving.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#2563eb,#4f46e5)] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_30px_rgba(37,99,235,0.24)] transition-all duration-300 hover:opacity-95"
      >
        <LayoutGrid className="h-4 w-4" />
        Show all templates
      </button>
    </div>
  )
}

export default TemplateEmptyState
