import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { scrollToSection } from './lib/scroll';
import HomePage from './pages/HomePage';
import { PortfolioChat } from './components/PortfolioChat';

const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

export function App() {
  // Smoothly scroll to same-page sections without appending #hash to the URL
  useEffect(() => {
    const onHashClick = (event) => {
      const anchor = event.target?.closest?.('a[href^="#"]');
      const href = anchor?.getAttribute('href');
      if (!href || href === '#') return;
      const targetId = href.slice(1);
      if (!document.getElementById(targetId)) return;

      event.preventDefault();
      scrollToSection(targetId, targetId === 'main-content' ? 0 : 64);
    };

    document.addEventListener('click', onHashClick);
    return () => document.removeEventListener('click', onHashClick);
  }, []);

  return (
    <BrowserRouter>
      <div className="flex min-h-dvh flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <Navbar />
        <div className="flex-1">
          <Suspense
            fallback={
              <div className="flex min-h-[50dvh] items-center justify-center font-mono-tech text-xs tracking-[0.16em] text-[var(--text-secondary)] uppercase">
                Loading view...
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </div>
        <Footer />
        <PortfolioChat />
      </div>
    </BrowserRouter>
  );
}

export default App;
