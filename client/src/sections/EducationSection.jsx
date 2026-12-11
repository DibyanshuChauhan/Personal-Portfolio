import { EDUCATION } from '../lib/portfolioData';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';

export function EducationSection() {
  return (
    <section
      id="education"
      tabIndex={-1}
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            id="education-heading"
            label="04 / EDUCATION"
            heading="Academic foundation."
            subtitle="Formal grounding in computer applications, algorithms, databases, and systems."
          />
        </Reveal>

        <div className="relative border-l border-[var(--border-subtle)] pl-6 sm:pl-10">
          <div className="space-y-10">
            {EDUCATION.map((edu, idx) => (
              <Reveal key={edu.institution} delay={idx * 0.08}>
                <article className="architect-border relative border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6 transition-colors hover:border-[var(--accent)] sm:p-8">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] top-8 h-3 w-3 border border-[var(--accent)] bg-[var(--bg-primary)] sm:-left-[47px]"
                  />

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="font-mono-tech m-0 text-xs tracking-[0.14em] text-[var(--accent)] uppercase">
                        {edu.period}
                      </p>
                      <h3 className="font-display mt-2 text-2xl font-bold text-[var(--text-primary)]">
                        {edu.institution}
                      </h3>
                      <p className="mt-1 text-base font-medium text-[var(--text-primary)]">
                        {edu.degree}
                      </p>
                      <p className="mt-1 text-sm text-[var(--text-secondary)]">
                        {edu.location}
                      </p>
                    </div>

                    <div className="border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 sm:text-right">
                      <span className="font-mono-tech block text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                        {edu.metricLabel}
                      </span>
                      <span className="font-display mt-1 block text-xl font-bold text-[var(--accent)]">
                        {edu.metricValue}
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
