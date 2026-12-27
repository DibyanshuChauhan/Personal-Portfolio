import { ArrowUpRight, Code2 } from 'lucide-react';
import { PROJECTS } from '../lib/portfolioData';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import { ExpenseXMockup, PerplexityMockup, StockRoomMockup } from '../components/ProjectMockups';
import { ProjectScreenshotGallery } from '../components/ProjectScreenshotGallery';

const PROJECT_SCREENSHOTS = {
  perplexity: [
    { src: '/project-screens/ai-email-assistant.png', label: 'Search & email workspace', alt: 'AI email assistant conversation workspace with web search and email modes' },
  ],
  expensex: [
    { src: '/project-screens/expensex-sign-in.png', label: 'Secure sign in', alt: 'ExpenseX sign-in screen with account form and finance-focused welcome panel' },
    { src: '/project-screens/expensex-dashboard.png', label: 'Expense dashboard', alt: 'ExpenseX dashboard showing budget summary, transaction entry, and spending breakdown' },
  ],
  stockroom: [
    { src: '/project-screens/stockroom-products.png', label: 'Product catalog', alt: 'StockRoom product catalog with inventory table, search, filters, and add-product form' },
    { src: '/project-screens/stockroom-dashboard.png', label: 'Sales dashboard', alt: 'StockRoom dashboard with monthly revenue, top products, and low-stock overview' },
  ],
  devcollab: [
    { src: '/project-screens/devcollab-dashboard.png', label: 'Team dashboard', alt: 'DevCollab workspace dashboard with task status, project activity, and collaboration navigation' },
  ],
};

function ProjectActions({ githubUrl, liveUrl }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="architect-btn font-mono-tech inline-flex min-h-11 items-center gap-2 border border-(--border-control) bg-(--bg-primary) px-4 py-2 text-xs tracking-[0.12em] text-(--text-primary) uppercase no-underline hover:border-(--accent) hover:text-(--accent)"
      >
        <Code2 className="h-4 w-4" aria-hidden="true" />
        <span>View Source Code</span>
      </a>
      {liveUrl ? (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="architect-btn font-mono-tech inline-flex min-h-11 items-center gap-2 border border-(--accent) bg-(--accent-fill) px-4 py-2 text-xs font-medium tracking-[0.12em] text-(--accent-ink) uppercase no-underline hover:opacity-90"
        >
          <span>Live Demo</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      ) : null}
    </div>
  );
}

export function ProjectsSection() {
  const [primaryProject, secondaryProject, tertiaryProject, fourthProject] = PROJECTS;

  return (
    <section
      id="projects"
      tabIndex={-1}
      className="border-b border-(--border-subtle) bg-(--bg-primary) py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            id="projects-heading"
            label="03 / SELECTED WORK"
            heading="Selected work. Real problems. Working solutions."
            subtitle="Interactive presentation previews built from verified repository architecture."
          />
        </Reveal>

        <div className="space-y-16 lg:space-y-24">
          {/* PROJECT 01 — Full-Span Editorial Layout */}
          <Reveal>
            <article className="architect-border group border border-(--border-subtle) bg-(--bg-secondary) transition-colors duration-300 hover:border-(--border-control)">
              <div className="border-b border-(--border-subtle) p-6 sm:p-8 lg:p-10">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono-tech bg-(--accent-fill) px-2.5 py-1 text-xs font-medium tracking-[0.14em] text-(--accent-ink) uppercase">
                      {primaryProject.number}
                    </span>
                    <span className="font-mono-tech text-xs tracking-[0.14em] text-(--text-secondary) uppercase">
                      {primaryProject.category}
                    </span>
                  </div>

                  <ProjectActions
                    githubUrl={primaryProject.githubUrl}
                    liveUrl={primaryProject.liveUrl}
                  />
                </div>

                <h3 className="font-display mt-6 text-2xl font-bold tracking-tight text-(--text-primary) sm:text-4xl">
                  {primaryProject.title}
                </h3>
                <p
                  className="mt-4 max-w-3xl text-base leading-relaxed text-(--text-secondary) sm:text-lg"
                  style={{ textWrap: 'pretty' }}
                >
                  {primaryProject.overview}
                </p>
              </div>

              <div className="overflow-hidden border-b border-(--border-subtle) p-4 sm:p-8 lg:p-10">
                <div className="transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.008]">
                  <PerplexityMockup />
                </div>
              </div>

              <div className="border-b border-(--border-subtle) p-4 sm:p-8 lg:p-10">
                <ProjectScreenshotGallery title={primaryProject.title} screenshots={PROJECT_SCREENSHOTS.perplexity} />
              </div>

              <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
                <div className="lg:col-span-6">
                  <h4 className="font-mono-tech mb-4 text-xs tracking-[0.16em] text-(--accent) uppercase">
                    Key Capabilities
                  </h4>
                  <ul className="m-0 grid list-none gap-2.5 p-0 sm:grid-cols-2">
                    {primaryProject.features.map((feat) => (
                      <li
                        key={feat}
                        className="relative pl-4 text-sm leading-relaxed text-(--text-primary) before:absolute before:left-0 before:top-2 before:h-1.5 before:w-1.5 before:bg-(--accent-fill)"
                      >
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-6">
                  <h4 className="font-mono-tech mb-4 text-xs tracking-[0.16em] text-(--accent) uppercase">
                    Engineering Challenges Solved
                  </h4>
                  <ul className="m-0 list-none space-y-3 p-0">
                    {primaryProject.challenges.map((challenge) => (
                      <li
                        key={challenge}
                        className="border-l-2 border-(--border-subtle) pl-4 text-sm leading-relaxed text-(--text-secondary)"
                      >
                        {challenge}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-(--border-subtle) pt-6 lg:col-span-12">
                  <span className="font-mono-tech mb-3 block text-[11px] tracking-[0.14em] text-(--text-secondary) uppercase">
                    Technology Stack
                  </span>
                  <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                    {primaryProject.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="font-mono-tech border border-(--border-subtle) bg-(--bg-primary) px-3 py-1 text-xs text-(--text-primary) transition-colors hover:border-(--accent) hover:text-(--accent)"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </Reveal>

          {/* PROJECT 02 — Asymmetrical Split Presentation */}
          <Reveal delay={0.06}>
            <article className="architect-border group grid border border-(--border-subtle) bg-(--bg-secondary) transition-colors duration-300 hover:border-(--border-control) lg:grid-cols-12">
              <div className="flex flex-col justify-between border-b border-(--border-subtle) p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r lg:p-10">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono-tech border border-(--accent) px-2.5 py-1 text-xs font-medium tracking-[0.14em] text-(--accent) uppercase">
                      {secondaryProject.number}
                    </span>
                    <span className="font-mono-tech text-xs tracking-[0.14em] text-(--text-secondary) uppercase">
                      {secondaryProject.category}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-3xl font-bold tracking-tight text-(--text-primary)">
                    {secondaryProject.title}
                  </h3>
                  <p className="font-mono-tech mt-1 text-xs text-(--text-secondary) uppercase">
                    {secondaryProject.subtitle}
                  </p>

                  <p
                    className="mt-5 text-base leading-relaxed text-(--text-secondary)"
                    style={{ textWrap: 'pretty' }}
                  >
                    {secondaryProject.overview}
                  </p>

                  <h4 className="font-mono-tech mt-7 mb-3 text-xs tracking-[0.16em] text-(--accent) uppercase">
                    Engineering Challenges
                  </h4>
                  <ul className="m-0 list-none space-y-2.5 p-0">
                    {secondaryProject.challenges.map((challenge) => (
                      <li
                        key={challenge}
                        className="border-l-2 border-(--border-subtle) pl-3.5 text-sm leading-relaxed text-(--text-secondary)"
                      >
                        {challenge}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-(--border-subtle) pt-6">
                  <ProjectActions
                    githubUrl={secondaryProject.githubUrl}
                    liveUrl={secondaryProject.liveUrl}
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between p-4 sm:p-8 lg:col-span-7 lg:p-10">
                <div className="overflow-hidden">
                  <div className="transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.008]">
                    <ExpenseXMockup />
                  </div>
                </div>

                <div className="mt-8 border-t border-(--border-subtle) pt-6">
                  <ProjectScreenshotGallery title={secondaryProject.title} screenshots={PROJECT_SCREENSHOTS.expensex} />
                </div>

                <div className="mt-8 grid gap-6 border-t border-(--border-subtle) pt-6 sm:grid-cols-2">
                  <div>
                    <h4 className="font-mono-tech mb-3 text-xs tracking-[0.16em] text-(--accent) uppercase">
                      Core Features
                    </h4>
                    <ul className="m-0 list-none space-y-2 p-0">
                      {secondaryProject.features.slice(0, 4).map((feat) => (
                        <li
                          key={feat}
                          className="relative pl-4 text-xs leading-relaxed text-(--text-primary) before:absolute before:left-0 before:top-1.5 before:h-1.5 before:w-1.5 before:bg-(--accent-fill)"
                        >
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-mono-tech mb-3 text-xs tracking-[0.16em] text-(--accent) uppercase">
                      Security &amp; Stack
                    </h4>
                    <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
                      {secondaryProject.techStack.map((tech) => (
                        <li
                          key={tech}
                          className="font-mono-tech border border-(--border-subtle) bg-(--bg-primary) px-2.5 py-1 text-[11px] text-(--text-primary) transition-colors hover:border-(--accent) hover:text-(--accent)"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>

          {/* PROJECT 03 — Inventory and order management system */}
          <Reveal delay={0.12}>
            <article className="architect-border group border border-(--border-subtle) bg-(--bg-secondary) transition-colors duration-300 hover:border-(--border-control)">
              <div className="border-b border-(--border-subtle) p-6 sm:p-8 lg:p-10">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono-tech bg-(--accent-fill) px-2.5 py-1 text-xs font-medium tracking-[0.14em] text-(--accent-ink) uppercase">
                      {tertiaryProject.number}
                    </span>
                    <span className="font-mono-tech text-xs tracking-[0.14em] text-(--text-secondary) uppercase">
                      {tertiaryProject.category}
                    </span>
                  </div>
                  <ProjectActions githubUrl={tertiaryProject.githubUrl} liveUrl={tertiaryProject.liveUrl} />
                </div>

                <h3 className="font-display mt-6 text-2xl font-bold tracking-tight text-(--text-primary) sm:text-4xl">
                  {tertiaryProject.title}
                </h3>
                <p className="font-mono-tech mt-1 text-xs text-(--text-secondary) uppercase">
                  {tertiaryProject.subtitle}
                </p>
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-(--text-secondary) sm:text-lg" style={{ textWrap: 'pretty' }}>
                  {tertiaryProject.overview}
                </p>
              </div>

              <div className="overflow-hidden border-b border-(--border-subtle) p-4 sm:p-8 lg:p-10">
                <div className="transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.008]">
                  <StockRoomMockup />
                </div>
              </div>

              <div className="border-b border-(--border-subtle) p-4 sm:p-8 lg:p-10">
                <ProjectScreenshotGallery title={tertiaryProject.title} screenshots={PROJECT_SCREENSHOTS.stockroom} />
              </div>

              <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
                <div className="lg:col-span-6">
                  <h4 className="font-mono-tech mb-4 text-xs tracking-[0.16em] text-(--accent) uppercase">
                    Product Capabilities
                  </h4>
                  <ul className="m-0 grid list-none gap-2.5 p-0 sm:grid-cols-2">
                    {tertiaryProject.features.map((feature) => (
                      <li key={feature} className="relative pl-4 text-sm leading-relaxed text-(--text-primary) before:absolute before:left-0 before:top-2 before:h-1.5 before:w-1.5 before:bg-(--accent-fill)">
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="lg:col-span-6">
                  <h4 className="font-mono-tech mb-4 text-xs tracking-[0.16em] text-(--accent) uppercase">
                    Engineering Decisions
                  </h4>
                  <ul className="m-0 list-none space-y-3 p-0">
                    {tertiaryProject.challenges.map((challenge) => (
                      <li key={challenge} className="border-l-2 border-(--border-subtle) pl-4 text-sm leading-relaxed text-(--text-secondary)">
                        {challenge}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="border-t border-(--border-subtle) pt-6 lg:col-span-12">
                  <span className="font-mono-tech mb-3 block text-[11px] tracking-[0.14em] text-(--text-secondary) uppercase">
                    Technology Stack
                  </span>
                  <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                    {tertiaryProject.techStack.map((tech) => (
                      <li key={tech} className="font-mono-tech border border-(--border-subtle) bg-(--bg-primary) px-3 py-1 text-xs text-(--text-primary) transition-colors hover:border-(--accent) hover:text-(--accent)">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </Reveal>

          {/* PROJECT 04 — Team collaboration platform */}
          <Reveal delay={0.18}>
            <article className="architect-border group border border-(--border-subtle) bg-(--bg-secondary) transition-colors duration-300 hover:border-(--border-control)">
              <div className="border-b border-(--border-subtle) p-6 sm:p-8 lg:p-10">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono-tech bg-(--accent-fill) px-2.5 py-1 text-xs font-medium tracking-[0.14em] text-(--accent-ink) uppercase">
                      {fourthProject.number}
                    </span>
                    <span className="font-mono-tech text-xs tracking-[0.14em] text-(--text-secondary) uppercase">
                      {fourthProject.category}
                    </span>
                  </div>
                  <ProjectActions githubUrl={fourthProject.githubUrl} liveUrl={fourthProject.liveUrl} />
                </div>

                <h3 className="font-display mt-6 text-2xl font-bold tracking-tight text-(--text-primary) sm:text-4xl">
                  {fourthProject.title}
                </h3>
                <p className="font-mono-tech mt-1 text-xs text-(--text-secondary) uppercase">
                  {fourthProject.subtitle}
                </p>
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-(--text-secondary) sm:text-lg" style={{ textWrap: 'pretty' }}>
                  {fourthProject.overview}
                </p>
              </div>

              <div className="border-b border-(--border-subtle) p-4 sm:p-8 lg:p-10">
                <ProjectScreenshotGallery title={fourthProject.title} screenshots={PROJECT_SCREENSHOTS.devcollab} />
              </div>

              <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
                <div className="lg:col-span-6">
                  <h4 className="font-mono-tech mb-4 text-xs tracking-[0.16em] text-(--accent) uppercase">
                    Core Features
                  </h4>
                  <ul className="m-0 grid list-none gap-2.5 p-0 sm:grid-cols-2">
                    {fourthProject.features.map((feature) => (
                      <li key={feature} className="relative pl-4 text-sm leading-relaxed text-(--text-primary) before:absolute before:left-0 before:top-2 before:h-1.5 before:w-1.5 before:bg-(--accent-fill)">
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="lg:col-span-6">
                  <h4 className="font-mono-tech mb-4 text-xs tracking-[0.16em] text-(--accent) uppercase">
                    Engineering Decisions
                  </h4>
                  <ul className="m-0 list-none space-y-3 p-0">
                    {fourthProject.challenges.map((challenge) => (
                      <li key={challenge} className="border-l-2 border-(--border-subtle) pl-4 text-sm leading-relaxed text-(--text-secondary)">
                        {challenge}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="border-t border-(--border-subtle) pt-6 lg:col-span-12">
                  <span className="font-mono-tech mb-3 block text-[11px] tracking-[0.14em] text-(--text-secondary) uppercase">
                    Technology Stack
                  </span>
                  <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                    {fourthProject.techStack.map((tech) => (
                      <li key={tech} className="font-mono-tech border border-(--border-subtle) bg-(--bg-primary) px-3 py-1 text-xs text-(--text-primary) transition-colors hover:border-(--accent) hover:text-(--accent)">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
