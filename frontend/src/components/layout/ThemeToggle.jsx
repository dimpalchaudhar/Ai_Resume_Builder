import { useResume } from '@/context/ResumeContext'

const options = [
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
  { id: 'system', label: 'System' },
]

function ThemeToggle() {
  const { theme, setTheme } = useResume()

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--surface)] px-3 py-2 shadow-[var(--card-shadow)]">
      <span className="text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
        Theme
      </span>
      <div className="inline-flex items-center gap-1 rounded-full bg-[var(--surface-alt)] p-1">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => setTheme(option.id)}
            className={`rounded-full px-3 py-2 text-xs font-semibold transition duration-200 ${
              theme === option.id
                ? 'bg-[linear-gradient(135deg,var(--brand),var(--brand-strong))] text-white shadow-[0_10px_24px_rgba(249,115,22,0.18)]'
                : 'text-[var(--text-primary)] hover:bg-[var(--surface)]'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default ThemeToggle
