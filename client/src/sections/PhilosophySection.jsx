import { PHILOSOPHY } from '../lib/portfolioData';
import { Reveal } from '../components/Reveal';

export function PhilosophySection() {
  return (
    <section
      aria-labelledby="philosophy-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <span className="font-mono-tech block text-xs tracking-[0.16em] text-[var(--accent)] uppercase">
                ENGINEERING ETHOS
              </span>
              <h2
                id="philosophy-heading"
                className="font-display mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Beyond writing code, I care about how things work.
              </h2>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-3">
          {PHILOSOPHY.map((item, idx) => (
            <Reveal key={item.code} delay={idx * 0.06}>
              <div className="architect-border h-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6">
                <span className="font-mono-tech text-xs tracking-[0.14em] text-[var(--accent)]">
                  {item.code}
                </span>
                <h3 className="font-display mt-3 text-xl font-semibold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 mb-0 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
