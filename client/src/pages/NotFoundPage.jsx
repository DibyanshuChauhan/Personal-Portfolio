import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

export default function NotFoundPage() {
  useEffect(() => {
    document.title = '404 — Route Not Found | Dibyanshu Chauhan';
  }, []);

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="arch-grid-bg flex min-h-[calc(100dvh-16rem)] items-center bg-[var(--bg-primary)] py-20"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="architect-border border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-8 sm:p-12">
          <div className="flex items-center gap-3">
            <Compass className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            <span className="font-mono-tech text-xs tracking-[0.18em] text-[var(--accent)] uppercase">
              ERROR 404 // ROUTE UNMAPPED
            </span>
          </div>

          <h1
            className="font-display mt-6 text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-6xl"
            style={{ textWrap: 'balance' }}
          >
            This architectural coordinate does not exist.
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
            The route you requested could not be found. Return to the main portfolio index to
            explore featured MERN &amp; AI projects, skills, and contact details.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/"
              className="font-mono-tech inline-flex min-h-12 items-center gap-2 border border-[var(--accent)] bg-[var(--accent-fill)] px-6 py-3 text-xs font-medium tracking-[0.14em] text-[var(--accent-ink)] uppercase no-underline transition-opacity hover:opacity-90"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Portfolio</span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
