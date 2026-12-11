export function SectionHeader({ label, heading, subtitle, id }) {
  return (
    <div className="mb-12 border-b border-[var(--border-subtle)] pb-8 lg:mb-16">
      <div className="mb-4 flex items-center gap-3">
        <span
          aria-hidden="true"
          className="inline-block h-2 w-2 bg-[var(--accent-fill)]"
        />
        <span className="font-mono-tech text-xs tracking-[0.18em] text-[var(--accent)] uppercase">
          {label}
        </span>
      </div>
      <div className="grid gap-4 lg:grid-cols-12 lg:items-end">
        <h2
          id={id}
          className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:col-span-8 lg:text-[2.75rem] lg:leading-[1.1]"
          style={{ textWrap: 'balance' }}
        >
          {heading}
        </h2>
        {subtitle ? (
          <p className="text-sm leading-relaxed text-[var(--text-secondary)] lg:col-span-4 lg:text-right">
            {subtitle}
          </p>
        ) : null}
      </div>
    </div>
  );
}
