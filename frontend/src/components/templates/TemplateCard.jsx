import { ArrowRight, Check, Eye } from 'lucide-react'
import TemplateThumbnail from '@/components/template/TemplateThumbnail'

function TemplateCard({ template, selected, onPreview, onUse }) {
  function handleKeyDown(event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onUse(template.id)
    }
  }

  return (
    <article
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      onClick={() => onUse(template.id)}
      onKeyDown={handleKeyDown}
      className={`group relative overflow-hidden rounded-[30px] border bg-white text-left shadow-[0_18px_38px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_60px_rgba(15,23,42,0.14)] focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-slate-50 ${
        selected ? 'border-blue-500 ring-1 ring-blue-100' : 'border-slate-200'
      }`}
    >
      <div className="border-b border-slate-100 bg-slate-50 p-4">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-blue-700">
            {template.type}
          </span>
          {selected ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white shadow-[0_12px_24px_rgba(37,99,235,0.22)]">
              <Check className="h-3.5 w-3.5" />
              Selected
            </span>
          ) : null}
        </div>

        <div className="relative mt-4 overflow-hidden rounded-[24px] border border-slate-200 bg-white p-3 transition-transform duration-300 group-hover:scale-[1.015]">
          <TemplateThumbnail id={template.id} />
          <div className="pointer-events-none absolute inset-0 rounded-[24px] bg-[linear-gradient(180deg,rgba(15,23,42,0.02),rgba(15,23,42,0.24)_65%,rgba(15,23,42,0.78))] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center px-3 pb-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
            <div className="pointer-events-auto flex w-full gap-2">
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation()
                  onPreview(template.id)
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/30 bg-white/15 px-3 py-2 text-sm font-semibold text-white backdrop-blur transition-all duration-300 hover:bg-white/25"
              >
                <Eye className="h-4 w-4" />
                Preview
              </button>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation()
                  onUse(template.id)
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#2563eb,#4f46e5)] px-3 py-2 text-sm font-semibold text-white shadow-[0_16px_30px_rgba(37,99,235,0.24)] transition-all duration-300 hover:opacity-95"
              >
                Use Template
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4 p-5">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{template.name}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{template.description}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
            Live preview
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
            Rendered sample
          </span>
          {selected ? (
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
              Current selection
            </span>
          ) : null}
        </div>

        <div className="flex gap-2 md:hidden">
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              onPreview(template.id)
            }}
            className="inline-flex flex-1 items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-all duration-300 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
          >
            Preview
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              onUse(template.id)
            }}
            className="inline-flex flex-1 items-center justify-center rounded-full bg-[linear-gradient(135deg,#2563eb,#4f46e5)] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_16px_30px_rgba(37,99,235,0.24)] transition-all duration-300 hover:opacity-95"
          >
            Use Template
          </button>
        </div>
      </div>
    </article>
  )
}

export default TemplateCard
