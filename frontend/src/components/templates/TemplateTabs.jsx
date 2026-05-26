function TemplateTabs({ tabs, activeTab, onChange }) {
  return (
    <div
      role="tablist"
      aria-label="Template categories"
      className="flex gap-2 overflow-x-auto pb-2"
    >
      {tabs.map((tab) => {
        const Icon = tab.icon
        const isActive = activeTab === tab.id

        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-all duration-300 ${
              isActive
                ? 'border-blue-500 bg-blue-50 text-blue-700 shadow-[0_10px_25px_rgba(37,99,235,0.12)]'
                : 'border-slate-200 bg-white text-slate-600 hover:-translate-y-0.5 hover:border-blue-200 hover:text-slate-900'
            }`}
          >
            <Icon className="h-4 w-4" />
            <span>{tab.label}</span>
            {tab.count != null ? (
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                  isActive ? 'bg-white/80 text-blue-700' : 'bg-slate-100 text-slate-500'
                }`}
              >
                {tab.count}
              </span>
            ) : null}
          </button>
        )
      })}
    </div>
  )
}

export default TemplateTabs
