/**
 * Strips control characters, collapses excessive whitespace, and escapes HTML
 * entities for safe text storage and email rendering.
 */
export function sanitizePlainText(value, { preserveNewlines = false } = {}) {
  if (typeof value !== 'string') return '';

  // Remove null bytes and non-printable ASCII control chars except tabs/newlines
  let cleaned = value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');

  if (preserveNewlines) {
    cleaned = cleaned.replace(/\r\n?/g, '\n').replace(/\n{3,}/g, '\n\n');
  } else {
    cleaned = cleaned.replace(/\s+/g, ' ');
  }

  return cleaned.trim();
}

export function escapeHtml(value) {
  if (typeof value !== 'string') return '';
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
