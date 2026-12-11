import { useEffect, useState } from 'react';

/**
 * Tracks the active section in the viewport using native scroll-target-group when
 * available, falling back to IntersectionObserver for broad browser compatibility.
 */
export function useScrollSpy(sectionIds, enabled = true) {
  const [activeId, setActiveId] = useState(sectionIds[0] || 'home');

  useEffect(() => {
    if (!enabled || !sectionIds.length) return undefined;

    const supportsScrollTargetGroup =
      typeof CSS !== 'undefined' && CSS.supports?.('scroll-target-group: auto');

    if (supportsScrollTargetGroup) {
      const syncFromNative = () => {
        const current = document.querySelector('.primary-nav-link:target-current');
        if (current) {
          const href = current.getAttribute('href') || '';
          const id = href.replace('#', '');
          if (id) setActiveId(id);
        }
      };
      syncFromNative();
      document.addEventListener('scrollend', syncFromNative, { passive: true });
      return () => document.removeEventListener('scrollend', syncFromNative);
    }

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      {
        rootMargin: '-40% 0px -50% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sectionIds, enabled]);

  return activeId;
}
