import { SKILL_CATEGORIES } from '../lib/portfolioData';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';

export function SkillsSection() {
  return (
    <section
      id="skills"
      tabIndex={-1}
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            id="skills-heading"
            label="02 / TECHNOLOGY"
            heading="Tools I use to bring ideas to life."
            subtitle="Structured across languages, full-stack frameworks, AI orchestration, and CS fundamentals."
          />
        </Reveal>

        <div className="border-t border-[var(--border-subtle)]">
          {SKILL_CATEGORIES.map((group, idx) => (
            <Reveal key={group.category} delay={idx * 0.04}>
              <div className="grid gap-4 border-b border-[var(--border-subtle)] py-6 transition-colors hover:bg-[var(--bg-primary)]/45 lg:grid-cols-12 lg:items-center lg:px-4">
                <div className="lg:col-span-4">
                  <span className="font-mono-tech block text-[11px] tracking-[0.16em] text-[var(--accent)] uppercase">
                    {group.code}
                  </span>
                  <h3 className="font-display mt-1 text-lg font-semibold text-[var(--text-primary)]">
                    {group.category}
                  </h3>
                </div>

                <ul
                  aria-label={group.category}
                  className="m-0 flex list-none flex-wrap gap-2 p-0 lg:col-span-8"
                >
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="font-mono-tech border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1.5 text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
