import { Check } from 'lucide-react'

function StepIndicator({ steps, activeStep = 0 }) {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {steps.map((step, index) => {
        const isActive = index === activeStep
        const isComplete = index < activeStep

        return (
          <div
            key={step.title}
            className={`rounded-[28px] border bg-white p-4 shadow-[0_14px_30px_rgba(15,23,42,0.05)] transition-all duration-300 ${
              isActive
                ? 'border-blue-500 ring-1 ring-blue-100'
                : isComplete
                  ? 'border-emerald-200 bg-emerald-50/70'
                  : 'border-slate-200'
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-2xl text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[linear-gradient(135deg,#2563eb,#4f46e5)] text-white shadow-[0_16px_28px_rgba(37,99,235,0.22)]'
                    : isComplete
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 text-slate-600'
                }`}
              >
                {isComplete ? <Check className="h-5 w-5" /> : String(index + 1).padStart(2, '0')}
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                  Step {index + 1}
                </p>
                <h3 className="text-base font-semibold text-slate-900">{step.title}</h3>
              </div>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-600">{step.description}</p>
          </div>
        )
      })}
    </div>
  )
}

export default StepIndicator
