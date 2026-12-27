import { BEYOND_CODE, EXPERIENCE } from '../lib/portfolioData';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      tabIndex={-1}
      className="border-b border-(--border-subtle) bg-(--bg-primary) py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="experience-heading"
          label="05 / EXPERIENCE"
          heading="Work, leadership, and community."
          subtitle="Professional experience alongside team problem-solving and campus leadership."
        />

        <div className="mb-10 grid gap-6">
          {EXPERIENCE.map((item) => (
            <Reveal key={item.organization}>
              <article className="architect-border border border-(--border-subtle) bg-(--bg-secondary) p-6 transition-colors hover:border-(--accent) sm:p-8">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="font-mono-tech text-xs tracking-[0.16em] text-(--accent)">PROFESSIONAL EXPERIENCE</p>
                    <h3 className="font-display mt-3 text-2xl font-bold text-(--text-primary)">{item.role}</h3>
                    <a
                      href={item.websiteUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex text-base text-(--text-secondary) underline decoration-(--border-subtle) underline-offset-4 transition-colors hover:text-(--accent)"
                    >
                      {item.organization}
                    </a>
                    {item.points?.length ? (
                      <ul className="m-0 mt-4 list-none space-y-2 p-0">
                        {item.points.map((point) => (
                          <li
                            key={point}
                            className="relative max-w-3xl pl-4 text-sm leading-relaxed text-(--text-secondary) before:absolute before:left-0 before:top-2 before:h-1.5 before:w-1.5 before:bg-(--accent-fill)"
                          >
                            {point}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                  <span className="w-fit border border-(--border-subtle) bg-(--bg-primary) px-3 py-1.5 font-mono-tech text-xs text-(--text-secondary)">{item.period}</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mb-5 font-mono-tech text-xs tracking-[0.16em] text-(--text-muted)">LEADERSHIP & COMMUNITY</p>

        <div className="grid gap-6 lg:grid-cols-3">
          {BEYOND_CODE.map((item, idx) => (
            <Reveal key={item.organization} delay={idx * 0.08}>
              <article className="architect-border flex h-full flex-col justify-between border border-(--border-subtle) bg-(--bg-secondary) p-6 transition-colors hover:border-(--accent) sm:p-7">
                <div>
                  <div className="flex items-center justify-between border-b border-(--border-subtle) pb-4">
                    <span className="font-mono-tech text-xs tracking-[0.16em] text-(--accent)">
                      {item.index}
                    </span>
                    <span className="font-mono-tech border border-(--border-subtle) bg-(--bg-primary) px-2.5 py-1 text-[11px] text-(--text-secondary) uppercase">
                      {item.role}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-xl font-bold text-(--text-primary)">
                    {item.organization}
                  </h3>

                  <ul className="m-0 mt-4 list-none space-y-3 p-0">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="relative pl-4 text-sm leading-relaxed text-(--text-secondary) before:absolute before:left-0 before:top-2 before:h-1.5 before:w-1.5 before:bg-(--accent-fill)"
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
