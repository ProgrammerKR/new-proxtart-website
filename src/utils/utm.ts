/**
 * ProXtart UTM Tracking & Marketing Attribution Engine
 * Captures, persists, and propagates marketing attribution parameters across user sessions and outbound redirects.
 */

export interface UtmParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  ref?: string;
  referrer?: string;
  gclid?: string;
  fbclid?: string;
  ttclid?: string;
  msclkid?: string;
  twclid?: string;
  source?: string;
  [key: string]: string | undefined;
}

const STORAGE_KEY = 'proxtart_utm_session';
const TRACKED_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'ref',
  'referrer',
  'gclid',
  'fbclid',
  'ttclid',
  'msclkid',
  'twclid',
  'source',
];

/**
 * Infer organic referrer source if not explicitly provided in UTMs
 */
function inferReferrerSource(): { utm_source?: string; utm_medium?: string } {
  if (typeof document === 'undefined' || !document.referrer) return {};
  try {
    const referrerUrl = new URL(document.referrer);
    const host = referrerUrl.hostname.toLowerCase();

    // If referrer is internal/same site, do not treat as external campaign
    if (typeof window !== 'undefined' && host === window.location.hostname.toLowerCase()) {
      return {};
    }

    if (host.includes('google.')) return { utm_source: 'google', utm_medium: 'organic' };
    if (host.includes('twitter.com') || host.includes('t.co') || host.includes('x.com')) {
      return { utm_source: 'twitter', utm_medium: 'social' };
    }
    if (host.includes('linkedin.com') || host.includes('lnkd.in')) {
      return { utm_source: 'linkedin', utm_medium: 'social' };
    }
    if (host.includes('facebook.com') || host.includes('fb.me')) {
      return { utm_source: 'facebook', utm_medium: 'social' };
    }
    if (host.includes('instagram.com')) return { utm_source: 'instagram', utm_medium: 'social' };
    if (host.includes('reddit.com')) return { utm_source: 'reddit', utm_medium: 'social' };
    if (host.includes('youtube.com') || host.includes('youtu.be')) {
      return { utm_source: 'youtube', utm_medium: 'social' };
    }
    if (host.includes('producthunt.com')) {
      return { utm_source: 'producthunt', utm_medium: 'referral' };
    }
    if (host.includes('news.ycombinator.com')) {
      return { utm_source: 'hackernews', utm_medium: 'referral' };
    }
    if (host.includes('github.com')) return { utm_source: 'github', utm_medium: 'referral' };

    return { utm_source: host, utm_medium: 'referral' };
  } catch {
    return {};
  }
}

/**
 * Capture UTM and attribution parameters from current URL and document referrer.
 * Stores in sessionStorage and localStorage for session persistence.
 */
export function captureUtmParams(): UtmParams {
  if (typeof window === 'undefined') return {};

  const collected: UtmParams = {};

  try {
    const searchParams = new URLSearchParams(window.location.search);

    // 1. Read query parameters from current URL
    TRACKED_KEYS.forEach((key) => {
      const val = searchParams.get(key);
      if (val && val.trim()) {
        collected[key] = val.trim();
      }
    });

    // 2. Retrieve previously stored UTM parameters if current URL didn't have all
    let previous: UtmParams = {};
    try {
      const sessionData = window.sessionStorage?.getItem(STORAGE_KEY);
      if (sessionData) previous = JSON.parse(sessionData);
      else {
        const localData = window.localStorage?.getItem(STORAGE_KEY);
        if (localData) previous = JSON.parse(localData);
      }
    } catch {
      // quiet fallback
    }

    // Merge: Current URL params take precedence over previous
    const merged: UtmParams = { ...previous, ...collected };

    // 3. Fallback: Infer referrer if utm_source is still missing
    if (!merged.utm_source) {
      const inferred = inferReferrerSource();
      if (inferred.utm_source) {
        merged.utm_source = inferred.utm_source;
        if (!merged.utm_medium && inferred.utm_medium) {
          merged.utm_medium = inferred.utm_medium;
        }
      }
    }

    // 4. Persist to storage if any parameters exist
    if (Object.keys(merged).length > 0) {
      const serialized = JSON.stringify(merged);
      try {
        window.sessionStorage?.setItem(STORAGE_KEY, serialized);
        window.localStorage?.setItem(STORAGE_KEY, serialized);
      } catch {
        // Storage quota / disabled fallback
      }
    }

    return merged;
  } catch {
    return {};
  }
}

/**
 * Get current stored UTM parameters
 */
export function getStoredUtmParams(): UtmParams {
  if (typeof window === 'undefined') return {};
  try {
    const sessionData = window.sessionStorage?.getItem(STORAGE_KEY);
    if (sessionData) return JSON.parse(sessionData);

    const localData = window.localStorage?.getItem(STORAGE_KEY);
    if (localData) return JSON.parse(localData);
  } catch {
    // quiet fallback
  }
  return captureUtmParams();
}

/**
 * Append or merge UTM and tracking parameters onto any destination URL.
 * Handles existing query params and hashes safely without duplicates.
 */
export function appendUtmToUrl(
  destinationUrl: string,
  extraParams?: Record<string, string | undefined>
): string {
  if (!destinationUrl || destinationUrl.startsWith('mailto:') || destinationUrl.startsWith('tel:') || destinationUrl.startsWith('#')) {
    return destinationUrl;
  }

  try {
    const utms = getStoredUtmParams();
    const allParams: Record<string, string> = {};

    // Collect valid UTMs
    Object.entries(utms).forEach(([k, v]) => {
      if (v) allParams[k] = v;
    });

    // Merge extra params
    if (extraParams) {
      Object.entries(extraParams).forEach(([k, v]) => {
        if (v) allParams[k] = v;
      });
    }

    if (Object.keys(allParams).length === 0) {
      return destinationUrl;
    }

    // Parse URL (support both relative and absolute paths)
    const isRelative = destinationUrl.startsWith('/');
    const dummyBase = 'https://proxtart.local';
    const parsed = new URL(destinationUrl, dummyBase);

    // Append / update search params without clobbering existing non-empty params
    Object.entries(allParams).forEach(([key, val]) => {
      if (!parsed.searchParams.has(key)) {
        parsed.searchParams.set(key, val);
      }
    });

    if (isRelative) {
      return `${parsed.pathname}${parsed.search}${parsed.hash}`;
    }

    return parsed.toString();
  } catch {
    return destinationUrl;
  }
}

// Auto-run capture on browser load
if (typeof window !== 'undefined') {
  captureUtmParams();
}
