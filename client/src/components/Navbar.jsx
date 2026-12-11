import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Download, Menu, Moon, Sun, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../lib/portfolioData';
import { scrollToSection } from '../lib/scroll';
import { useTheme } from '../hooks/useTheme';
import { useScrollSpy } from '../hooks/useScrollSpy';

const SECTION_IDS = NAV_LINKS.map((item) => item.id);

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const { resolvedTheme, toggleTheme } = useTheme();
  const activeId = useScrollSpy(SECTION_IDS, isHome);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dialogRef = useRef(null);
  const sheetRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openDrawer = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    if (dialogRef.current?.open) dialogRef.current.close();
    setDrawerOpen(false);
  };

  const handleNavClick = (event, link) => {
    closeDrawer();
    if (!isHome) {
      event.preventDefault();
      navigate('/');
      setTimeout(() => scrollToSection(link.id), 90);
    }
  };

  return (
    <>
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <header
        className={`sticky top-0 z-50 border-b border-[var(--border-subtle)] transition-colors duration-200 ${
          scrolled ? 'bg-[var(--bg-primary)]/95 backdrop-blur-md' : 'bg-[var(--bg-primary)]'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a
            href={isHome ? '#home' : '/'}
            onClick={(e) => handleNavClick(e, { id: 'home' })}
            className="font-mono-tech inline-flex min-h-11 items-center gap-2.5 text-xs font-medium tracking-[0.18em] text-[var(--text-primary)] uppercase no-underline transition-colors hover:text-[var(--accent)] sm:text-sm"
          >
            <span aria-hidden="true" className="inline-block h-2.5 w-2.5 bg-[var(--accent-fill)]" />
            <span>{PROFILE.brand}</span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            <ul className="primary-nav-list m-0 flex list-none items-center gap-1 p-0">
              {NAV_LINKS.map((link) => {
                const isActive = isHome && activeId === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={isHome ? link.href : '/'}
                      onClick={(e) => handleNavClick(e, link)}
                      aria-current={isActive ? 'true' : 'false'}
                      className={`primary-nav-link font-mono-tech relative inline-flex min-h-11 items-center px-3 py-2 text-xs tracking-[0.12em] uppercase no-underline transition-colors after:absolute after:inset-x-3 after:bottom-2 after:h-[2px] after:origin-left after:bg-[var(--accent)] after:transition-transform after:duration-200 ${
                        isActive
                          ? 'target-current text-[var(--accent)] after:scale-x-100'
                          : 'text-[var(--text-secondary)] after:scale-x-0 hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={resolvedTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="architect-btn inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span className="theme-icon-light items-center justify-center" aria-hidden="true">
                <Sun className="h-4 w-4" />
              </span>
              <span className="theme-icon-dark items-center justify-center" aria-hidden="true">
                <Moon className="h-4 w-4" />
              </span>
            </button>

            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFilename}
              className="architect-btn font-mono-tech hidden min-h-11 items-center gap-2 border border-[var(--accent)] bg-[var(--accent-fill)] px-4 py-2 text-xs font-medium tracking-[0.12em] text-[var(--accent-ink)] uppercase no-underline hover:opacity-90 sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={openDrawer}
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Open navigation menu"
              className="architect-btn inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:border-[var(--accent)] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <dialog
        id="mobile-nav-drawer"
        ref={dialogRef}
        aria-label="Mobile navigation"
        onClose={() => setDrawerOpen(false)}
        onClick={(event) => {
          if (sheetRef.current && !sheetRef.current.contains(event.target)) closeDrawer();
        }}
        className="mobile-drawer"
      >
        <div className="flex min-h-dvh justify-end">
          <div
            ref={sheetRef}
            className="flex w-full max-w-sm flex-col justify-between border-l border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6 text-[var(--text-primary)]"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-5">
                <span className="font-mono-tech text-xs tracking-[0.18em] text-[var(--accent)] uppercase">
                  NAVIGATION // INDEX
                </span>
                <button
                  type="button"
                  onClick={closeDrawer}
                  aria-label="Close navigation menu"
                  autoFocus
                  className="architect-btn inline-flex min-h-12 min-w-12 cursor-pointer items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:border-[var(--accent)]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile" className="mt-6">
                <ul className="m-0 flex list-none flex-col gap-1 p-0">
                  {NAV_LINKS.map((link, idx) => {
                    const isActive = isHome && activeId === link.id;
                    return (
                      <li key={link.id}>
                        <a
                          href={isHome ? link.href : '/'}
                          onClick={(e) => handleNavClick(e, link)}
                          aria-current={isActive ? 'true' : 'false'}
                          className={`flex min-h-12 items-center justify-between border-b border-[var(--border-subtle)] px-2 py-3 font-display text-xl font-semibold no-underline transition-colors ${
                            isActive
                              ? 'text-[var(--accent)]'
                              : 'text-[var(--text-primary)] hover:text-[var(--accent)]'
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span className="font-mono-tech text-xs text-[var(--text-secondary)]">
                              0{idx + 1}
                            </span>
                            <span>{link.label}</span>
                          </span>
                          <ArrowUpRight className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>

            <div className="mt-8 space-y-4 border-t border-[var(--border-subtle)] pt-6">
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFilename}
                onClick={closeDrawer}
                className="architect-btn font-mono-tech flex min-h-12 w-full items-center justify-center gap-2 border border-[var(--accent)] bg-[var(--accent-fill)] px-4 py-3 text-xs font-medium tracking-[0.14em] text-[var(--accent-ink)] uppercase no-underline"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>

              <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-tech inline-flex min-h-10 items-center uppercase text-[var(--text-secondary)] hover:text-[var(--accent)]"
                >
                  GitHub ↗
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-tech inline-flex min-h-10 items-center uppercase text-[var(--text-secondary)] hover:text-[var(--accent)]"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-mono-tech inline-flex min-h-10 items-center uppercase text-[var(--text-secondary)] hover:text-[var(--accent)]"
                >
                  Email ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
