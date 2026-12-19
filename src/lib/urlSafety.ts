/**
 * Validates external URLs so only safe HTTP/HTTPS links or relative local
 * static file paths are allowed in href/download attributes.
 */
export function isSafeUrl(raw: string | undefined | null): boolean {
  if (!raw || typeof raw !== 'string') return false;
  const trimmed = raw.trim();
  if (!trimmed) return false;

  // Allow safe relative static paths under the same origin
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return true;
  }

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function sanitizeExternalUrl(raw: string | undefined | null): string | null {
  if (!isSafeUrl(raw)) return null;
  return raw!.trim();
}

export function sanitizeFileName(name: string): string {
  const cleaned = name
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || 'release';
}
