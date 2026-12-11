import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../lib/portfolioData';
import { scrollToSection } from '../lib/scroll';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const handleNavClick = (event, link) => {
    if (!isHome) {
      event.preventDefault();
      navigate('/');
      setTimeout(() => scrollToSection(link.id), 90);
    }
  };

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-[var(--accent-fill)]" />
              <span className="font-mono-tech text-sm font-medium tracking-[0.18em] text-[var(--text-primary)] uppercase">
                {PROFILE.brand}
              </span>
            </div>
            <p className="mt-4 max-w-sm font-display text-xl font-medium text-[var(--text-primary)]">
              &ldquo;Designed with intention. Built with code.&rdquo;
            </p>
            <p className="mt-2 font-mono-tech text-xs text-[var(--text-secondary)]">
              {PROFILE.location}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:col-span-7">
            <div>
              <h2 className="font-mono-tech mb-4 text-xs tracking-[0.16em] text-[var(--text-secondary)] uppercase">
                Navigation
              </h2>
              <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={isHome ? link.href : '/'}
                      onClick={(e) => handleNavClick(e, link)}
                      className="inline-flex min-h-8 items-center text-sm text-[var(--text-primary)] no-underline transition-colors hover:text-[var(--accent)]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono-tech mb-4 text-xs tracking-[0.16em] text-[var(--text-secondary)] uppercase">
                Connect
              </h2>
              <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                <li>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-8 items-center gap-1.5 text-sm text-[var(--text-primary)] no-underline transition-colors hover:text-[var(--accent)]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-secondary)]" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-8 items-center gap-1.5 text-sm text-[var(--text-primary)] no-underline transition-colors hover:text-[var(--accent)]"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-secondary)]" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex min-h-8 items-center gap-1.5 text-sm text-[var(--text-primary)] no-underline transition-colors hover:text-[var(--accent)]"
                  >
                    <span>{PROFILE.email}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-secondary)]" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-secondary)] sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono-tech m-0">&copy; {currentYear} {PROFILE.name}. All rights reserved.</p>
          <p className="font-mono-tech m-0">MERN STACK // THE DIGITAL ARCHITECT</p>
        </div>
      </div>
    </footer>
  );
}
