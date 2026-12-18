export const SITE_ORIGIN = 'https://brandelier.in';

const FILE_EXTENSION_RE = /\.[a-zA-Z0-9]{1,8}$/;

/**
 * Normalizes a path or URL to the canonical HTTPS non-www trailing-slash format.
 * Preserves root '/' and skips appending slashes to file extensions.
 */
export function toCanonicalUrl(pathOrUrl: string): string {
  const raw = (pathOrUrl || '/').trim();
  let pathname = '/';

  if (raw.startsWith('http://') || raw.startsWith('https://')) {
    try {
      const parsed = new URL(raw);
      pathname = parsed.pathname || '/';
    } catch {
      pathname = '/';
    }
  } else {
    pathname = raw.split(/[?#]/)[0] || '/';
  }

  if (!pathname.startsWith('/')) {
    pathname = `/${pathname}`;
  }

  // Strip trailing index.html if present
  if (pathname.endsWith('/index.html')) {
    pathname = pathname.slice(0, -'index.html'.length) || '/';
  } else if (pathname === '/index.html') {
    pathname = '/';
  }

  if (pathname !== '/' && !pathname.endsWith('/') && !FILE_EXTENSION_RE.test(pathname)) {
    pathname = `${pathname}/`;
  }

  return `${SITE_ORIGIN}${pathname}`;
}

/**
 * Normalizes an internal link href to a canonical trailing-slash path
 * without altering external URLs, mailto/tel links, or hash anchors.
 */
export function toCanonicalPath(href: string): string {
  if (!href || typeof href !== 'string') return '/';
  const trimmed = href.trim();

  if (
    trimmed === '/' ||
    trimmed.startsWith('#') ||
    trimmed.startsWith('mailto:') ||
    trimmed.startsWith('tel:') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://')
  ) {
    return trimmed;
  }

  const hashIndex = trimmed.indexOf('#');
  const queryIndex = trimmed.indexOf('?');
  const splitIndex =
    hashIndex === -1
      ? queryIndex
      : queryIndex === -1
        ? hashIndex
        : Math.min(hashIndex, queryIndex);

  const pathPart = splitIndex === -1 ? trimmed : trimmed.slice(0, splitIndex);
  const suffix = splitIndex === -1 ? '' : trimmed.slice(splitIndex);

  if (!pathPart || pathPart === '/' || FILE_EXTENSION_RE.test(pathPart)) {
    return `${pathPart || '/'}${suffix}`;
  }

  const normalized = pathPart.endsWith('/') ? pathPart : `${pathPart}/`;
  return `${normalized}${suffix}`;
}
