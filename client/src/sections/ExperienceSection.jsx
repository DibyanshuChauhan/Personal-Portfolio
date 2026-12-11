import { BEYOND_CODE } from '../lib/portfolioData';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      tabIndex={-1}
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="experience-heading"
          label="05 / BEYOND CODE"
          heading="Hackathons, leadership, and community."
          subtitle="Team problem-solving and campus leadership experiences outside regular coursework."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {BEYOND_CODE.map((item, idx) => (
            <Reveal key={item.organization} delay={idx * 0.08}>
              <article className="architect-border flex h-full flex-col justify-between border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 transition-colors hover:border-[var(--accent)] sm:p-7">
                <div>
                  <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                    <span className="font-mono-tech text-xs tracking-[0.16em] text-[var(--accent)]">
                      {item.index}
                    </span>
                    <span className="font-mono-tech border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)] uppercase">
                      {item.role}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-xl font-bold text-[var(--text-primary)]">
                    {item.organization}
                  </h3>

                  <ul className="m-0 mt-4 list-none space-y-3 p-0">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="relative pl-4 text-sm leading-relaxed text-[var(--text-secondary)] before:absolute before:left-0 before:top-2 before:h-1.5 before:w-1.5 before:bg-[var(--accent-fill)]"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
