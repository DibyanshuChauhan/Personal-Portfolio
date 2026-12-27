import { ArrowDown, ArrowRight, Download } from 'lucide-react';
import { PROFILE } from '../lib/portfolioData';
import { PortraitShowcase } from '../components/PortraitShowcase';

export function HeroSection() {
  return (
    <section
      id="home"
      tabIndex={-1}
      className="arch-grid-bg relative border-b border-(--border-subtle) bg-(--bg-primary)"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2.5 border border-(--border-subtle) bg-(--bg-secondary) px-3.5 py-2">
              <span
                aria-hidden="true"
                className="pulse-dot inline-block h-2 w-2 rounded-full bg-(--accent-fill)"
              />
              <span className="font-mono-tech text-[11px] font-medium tracking-[0.16em] text-(--accent) uppercase">
                {PROFILE.availabilityLabel}
              </span>
            </div>

            <h1
              id="hero-heading"
              tabIndex={-1}
              className="font-display text-4xl font-bold tracking-tight text-(--text-primary) sm:text-5xl lg:text-[3.75rem] lg:leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              Building <span className="text-(--accent)">digital products.</span>
              <br />
              Engineering{' '}
              <span className="underline decoration-(--accent) decoration-2 underline-offset-8">
                intelligent experiences.
              </span>
            </h1>

            <p
              className="mt-6 max-w-2xl text-base leading-relaxed text-(--text-secondary) sm:text-lg"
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
                  className="font-mono-tech border border-(--border-subtle) bg-(--bg-secondary) px-3 py-1.5 text-xs tracking-[0.08em] text-(--text-primary) uppercase transition-colors hover:border-(--accent)"
                >
                  {tag}
                </li>
              ))}
            </ul>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#projects"
                className="architect-btn font-mono-tech inline-flex min-h-12 items-center gap-2.5 border border-(--accent) bg-(--accent-fill) px-6 py-3 text-xs font-medium tracking-[0.14em] text-(--accent-ink) uppercase no-underline hover:opacity-90"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFilename}
                className="architect-btn font-mono-tech inline-flex min-h-12 items-center gap-2.5 border border-(--border-control) bg-(--bg-secondary) px-5 py-3 text-xs font-medium tracking-[0.14em] text-(--text-primary) uppercase no-underline hover:border-(--accent) hover:text-(--accent)"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="architect-btn font-mono-tech inline-flex min-h-12 items-center px-3 py-3 text-xs font-medium tracking-[0.14em] text-(--text-secondary) uppercase underline decoration-(--border-control) underline-offset-4 hover:text-(--accent) hover:decoration-(--accent)"
              >
                Let&apos;s Connect
              </a>
            </div>
          </div>

          {/* Right Interactive Portrait Showcase */}
          <div className="lg:col-span-5">
            <PortraitShowcase />
            <div className="mt-3 flex items-center justify-between border border-(--border-subtle) bg-(--bg-primary) px-4 py-2.5">
              <span className="font-mono-tech text-[11px] tracking-[0.12em] text-(--text-secondary) uppercase">
                IMS UNISON // MCA &apos;27
              </span>
              <span className="font-mono-tech text-[11px] tracking-[0.12em] text-(--text-primary) uppercase">
                RISHIKESH, INDIA
              </span>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-14 flex items-center justify-between border-t border-(--border-subtle) pt-6">
          <a
            href="#about"
            className="font-mono-tech inline-flex min-h-10 items-center gap-2 text-xs tracking-[0.16em] text-(--text-secondary) uppercase no-underline transition-colors hover:text-(--accent)"
          >
            <ArrowDown className="h-3.5 w-3.5 text-(--accent)" aria-hidden="true" />
            <span>Scroll to explore architecture</span>
          </a>
          <span className="font-mono-tech hidden text-xs tracking-[0.16em] text-(--text-secondary) uppercase sm:inline">
            00 / INDEX
          </span>
        </div>
      </div>
    </section>
  );
}
