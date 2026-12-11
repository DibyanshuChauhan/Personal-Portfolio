import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'color-scheme';

function getSystemScheme() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredScheme() {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
}

function applySchemeToDocument(storedScheme) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  const value = storedScheme ?? 'light dark';
  if (meta) {
    meta.setAttribute('content', value);
  }
  if (storedScheme) {
    document.documentElement.setAttribute('data-theme', storedScheme);
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
}

/**
 * Two-state theme toggle backed by <meta name="color-scheme"> and localStorage.
 * Reverts to system default ("light dark") when toggled back to match OS preference.
 */
export function useTheme() {
  const [storedScheme, setStoredScheme] = useState(() => getStoredScheme());
  const [systemScheme, setSystemScheme] = useState(() => getSystemScheme());

  const resolvedTheme = storedScheme ?? systemScheme;

  useEffect(() => {
    applySchemeToDocument(storedScheme);
  }, [storedScheme]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleMediaChange = (event) => {
      // Do NOT clear storedScheme here so explicit user overrides survive OS time-of-day shifts
      setSystemScheme(event.matches ? 'dark' : 'light');
    };
    mediaQuery.addEventListener('change', handleMediaChange);

    const handleStorage = (event) => {
      if (event.key === STORAGE_KEY) {
        const next = event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : null;
        setStoredScheme(next);
      }
    };
    window.addEventListener('storage', handleStorage);

    return () => {
      mediaQuery.removeEventListener('change', handleMediaChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    const currentSystem = getSystemScheme();
    const currentResolved = storedScheme ?? currentSystem;
    const target = currentResolved === 'dark' ? 'light' : 'dark';

    if (target === currentSystem) {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage restrictions
      }
      setStoredScheme(null);
    } else {
      try {
        localStorage.setItem(STORAGE_KEY, target);
      } catch {
        // Ignore storage restrictions
      }
      setStoredScheme(target);
    }
  }, [storedScheme]);

  return {
    resolvedTheme,
    toggleTheme,
  };
}
