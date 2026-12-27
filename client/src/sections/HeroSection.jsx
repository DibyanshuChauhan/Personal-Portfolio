import { ArrowDown, ArrowRight, Download } from 'lucide-react';
import { PROFILE } from '../lib/portfolioData';
import { PortraitShowcase } from '../components/PortraitShowcase';

export function HeroSection() {
  return (
    <section
      id="home"
      tabIndex={-1}
      className="arch-grid-bg relative border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2.5 border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2">
              <span
                aria-hidden="true"
                className="pulse-dot inline-block h-2 w-2 rounded-full bg-[var(--accent-fill)]"
              />
              <span className="font-mono-tech text-[11px] font-medium tracking-[0.16em] text-[var(--accent)] uppercase">
                {PROFILE.availabilityLabel}
              </span>
            </div>

            <h1
              id="hero-heading"
              tabIndex={-1}
              className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              Building <span className="text-[var(--accent)]">digital products.</span>
              <br />
              Engineering{' '}
              <span className="underline decoration-[var(--accent)] decoration-2 underline-offset-8">
                intelligent experiences.
              </span>
            </h1>

            <p
              className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
              style={{ textWrap: 'pretty' }}
            >
              {PROFILE.heroDescription}
            </p>

            {/* Metadata Strip */}
            <ul
              aria-label="Specializations"
              className="m-0 mt-7 flex list-none flex-wrap gap-2 p-0"
            >
              {PROFILE.heroTags.map((tag) => (
                <li
                  key={tag}
                  className="font-mono-tech border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs tracking-[0.08em] text-[var(--text-primary)] uppercase transition-colors hover:border-[var(--accent)]"
                >
                  {tag}
                </li>
              ))}
            </ul>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#projects"
                className="architect-btn font-mono-tech inline-flex min-h-12 items-center gap-2.5 border border-[var(--accent)] bg-[var(--accent-fill)] px-6 py-3 text-xs font-medium tracking-[0.14em] text-[var(--accent-ink)] uppercase no-underline hover:opacity-90"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFilename}
                className="architect-btn font-mono-tech inline-flex min-h-12 items-center gap-2.5 border border-[var(--border-control)] bg-[var(--bg-secondary)] px-5 py-3 text-xs font-medium tracking-[0.14em] text-[var(--text-primary)] uppercase no-underline hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="architect-btn font-mono-tech inline-flex min-h-12 items-center px-3 py-3 text-xs font-medium tracking-[0.14em] text-[var(--text-secondary)] uppercase underline decoration-[var(--border-control)] underline-offset-4 hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
              >
                Let&apos;s Connect
              </a>
            </div>
          </div>

          {/* Right Interactive Portrait Showcase */}
          <div className="lg:col-span-5">
            <PortraitShowcase />
            <div className="mt-3 flex items-center justify-between border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5">
              <span className="font-mono-tech text-[11px] tracking-[0.12em] text-[var(--text-secondary)] uppercase">
                IMS UNISON // MCA &apos;27
              </span>
              <span className="font-mono-tech text-[11px] tracking-[0.12em] text-[var(--text-primary)] uppercase">
                RISHIKESH, INDIA
              </span>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-14 flex items-center justify-between border-t border-[var(--border-subtle)] pt-6">
          <a
            href="#about"
            className="font-mono-tech inline-flex min-h-10 items-center gap-2 text-xs tracking-[0.16em] text-[var(--text-secondary)] uppercase no-underline transition-colors hover:text-[var(--accent)]"
          >
            <ArrowDown className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>Scroll to explore architecture</span>
          </a>
          <span className="font-mono-tech hidden text-xs tracking-[0.16em] text-[var(--text-secondary)] uppercase sm:inline">
            00 / INDEX
          </span>
        </div>
      </div>
    </section>
  );
}
