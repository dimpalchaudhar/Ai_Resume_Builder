import { useResume } from '@/context/ResumeContext'

function StepSidebar() {
  const { currentStep, setCurrentStep, stepConfig, validationErrors } = useResume()

  return (
    <aside className="rounded-[30px] border border-[var(--border-color)] bg-[var(--surface)] p-4 shadow-[var(--card-shadow-strong)]">
      <p className="px-3 text-sm font-medium uppercase tracking-[0.24em] text-[var(--text-muted)]">
        Builder steps
      </p>
      <p className="px-3 pt-2 text-sm leading-6 text-[var(--text-muted)]">
        Move through each section and keep the preview polished as you go.
      </p>
      <div className="mt-4 space-y-2">
        {stepConfig.map((step, index) => {
          const hasError =
            (step.id === 'personal' &&
              (validationErrors.fullName || validationErrors.email || validationErrors.role)) ||
            validationErrors[step.id]

          return (
            <button
              key={step.id}
              type="button"
              onClick={() => setCurrentStep(step.id)}
              className={`flex w-full items-center justify-between rounded-[22px] border px-3 py-3 text-left transition-all duration-300 ${
                currentStep === step.id
                  ? 'border-transparent bg-[linear-gradient(135deg,var(--brand),var(--brand-strong))] text-white shadow-[0_20px_36px_rgba(230,126,34,0.22)]'
                  : 'border-[var(--border-color)] bg-[var(--surface-alt)] text-[var(--text-primary)] hover:-translate-y-0.5 hover:border-[var(--brand)] hover:bg-[var(--surface)]'
              }`}
            >
              <span className="flex items-center">
                <span className="mr-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--surface-alt)] text-xs font-semibold text-[var(--text-primary)] opacity-90">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {step.label}
              </span>
              {hasError ? (
                <span className="rounded-full bg-[var(--surface)] px-2 py-1 text-xs font-semibold text-[var(--text-primary)]">
                  Fix
                </span>
              ) : null}
            </button>
          )
        })}
      </div>
    </aside>
  )
}

export default StepSidebar
