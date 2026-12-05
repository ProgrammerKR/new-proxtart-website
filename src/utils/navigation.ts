import { appendUtmToUrl } from './utm';

export interface AppUrlOptions {
  preserveUtm?: boolean;
  extraParams?: Record<string, string | undefined>;
}

/**
 * Utility to resolve application routes across production and development environments.
 * - Prevents open redirect vulnerabilities by strictly validating internal paths.
 * - Automatically attaches and preserves UTM marketing attribution parameters.
 */
export function getAppUrl(path: string, options?: AppUrlOptions): string {
  // Normalize & sanitize path to prevent open redirect vulnerabilities
  let safePath = (path || '/').trim();

  // Guard against protocol-relative URLs (//evil.com) or external protocols
  if (safePath.startsWith('//') || /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(safePath)) {
    try {
      const parsed = new URL(safePath, 'https://proxtart.com');
      if (parsed.hostname === 'proxtart.com' || parsed.hostname.endsWith('.proxtart.com')) {
        safePath = `${parsed.pathname}${parsed.search}${parsed.hash}`;
      } else {
        safePath = '/signup';
      }
    } catch {
      safePath = '/signup';
    }
  }

  // Ensure safePath starts with a single leading slash
  if (!safePath.startsWith('/')) {
    safePath = `/${safePath}`;
  }

  let finalUrl = safePath;

  if (typeof window !== 'undefined') {
    const hostname = window.location.hostname;
    // If running directly on the primary domain proxtart.com
    if (hostname === 'proxtart.com' || hostname.endsWith('.proxtart.com')) {
      finalUrl = safePath;
    } else {
      finalUrl = `https://proxtart.com${safePath}`;
    }
  } else {
    // Fallback to production app URL when SSR or standalone
    finalUrl = `https://proxtart.com${safePath}`;
  }

  // Automatically attach UTM and marketing attribution parameters unless explicitly opted out
  if (options?.preserveUtm !== false) {
    finalUrl = appendUtmToUrl(finalUrl, options?.extraParams);
  }

  return finalUrl;
}
