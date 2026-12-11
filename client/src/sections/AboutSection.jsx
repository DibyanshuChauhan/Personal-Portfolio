import { ABOUT_HIGHLIGHTS } from '../lib/portfolioData';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';

export function AboutSection() {
  return (
    <section
      id="about"
      tabIndex={-1}
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="about-heading"
          label="01 / ABOUT"
          heading="Engineering with curiosity. Building with purpose."
          subtitle="From interface architecture to database modeling and production deployment."
        />

        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="space-y-5 lg:col-span-5" delay={0.05}>
            <p
              className="text-base leading-relaxed text-[var(--text-primary)] sm:text-lg"
              style={{ textWrap: 'pretty' }}
            >
              I&apos;m a Full-Stack JavaScript Developer currently pursuing a Master of Computer
              Applications at IMS Unison University. My interests lie in building practical web
              applications, designing reliable backend systems, and exploring how AI can improve
              everyday digital experiences.
            </p>
            <p
              className="text-base leading-relaxed text-[var(--text-secondary)]"
              style={{ textWrap: 'pretty' }}
            >
              I enjoy working across the complete development lifecycle — from designing user
              interfaces and structuring databases to developing APIs, integrating intelligent
              services, and deploying applications.
            </p>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-1">
            {ABOUT_HIGHLIGHTS.map((item, idx) => (
              <Reveal key={item.index} delay={0.08 * idx}>
                <article className="architect-border group grid gap-3 border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 transition-colors hover:border-[var(--accent)] sm:grid-cols-12 sm:items-baseline">
                  <span className="font-mono-tech text-xs tracking-[0.16em] text-[var(--accent)] sm:col-span-2">
                    {item.index}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[var(--text-primary)] sm:col-span-4">
                    {item.title}
                  </h3>
                  <p className="m-0 text-sm leading-relaxed text-[var(--text-secondary)] sm:col-span-6">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
