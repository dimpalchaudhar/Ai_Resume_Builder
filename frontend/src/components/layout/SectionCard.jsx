function SectionCard({ title, description, children, actions }) {
  return (
    <section className="rounded-[30px] border border-[var(--border-color)] bg-[var(--surface)] p-5 shadow-[var(--card-shadow-strong)] backdrop-blur sm:p-6">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-xl tracking-tight text-[var(--text-primary)]">
            {title}
          </h2>
          {description ? (
            <p className="mt-1 max-w-2xl text-sm leading-6 text-[var(--text-muted)]">
              {description}
            </p>
          ) : null}
        </div>
        {actions}
      </div>
      {children}
    </section>
  )
}

export default SectionCard
