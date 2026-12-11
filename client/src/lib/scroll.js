export function scrollToSection(id, offset = 64) {
  const element = document.getElementById(id.replace(/^#/, ''));
  if (!element) return;

  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const top = element.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top: Math.max(0, top), behavior: reduced ? 'auto' : 'smooth' });
  element.focus({ preventScroll: true });
}
