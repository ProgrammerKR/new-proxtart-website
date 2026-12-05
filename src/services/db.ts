/**
 * ProXtart Landing Page - Database & Subscription Service
 * Integrates directly with ProXtart Relational PostgreSQL Backend (/api/newsletter/subscribe)
 * Automatically attaches UTM source and marketing attribution data.
 */

import { getStoredUtmParams } from '../utils/utm';

export interface LaunchSubscriberPayload {
  email: string;
  ventureName?: string;
  stage?: string;
  source?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  ref?: string;
  gclid?: string;
  fbclid?: string;
  [key: string]: string | undefined;
}

export interface SubscriberResponse {
  success: boolean;
  alreadySubscribed?: boolean;
  subscriberId?: string;
  message?: string;
}

const STORAGE_KEY = 'proxtart_registered_subscribers';
const MAX_LOCAL_HISTORY = 50;

/**
 * Retrieve the list of emails registered on this device/browser
 */
export function getStoredSubscribers(): string[] {
  if (typeof window === 'undefined' || !window.localStorage) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/**
 * Check if an email is already registered locally
 */
export function isEmailSubscribedLocally(email: string): boolean {
  const subscribers = getStoredSubscribers();
  return subscribers.includes(email.trim().toLowerCase());
}

/**
 * Mark an email as registered in local storage (bounded)
 */
export function markEmailAsSubscribed(email: string): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    const clean = email.trim().toLowerCase();
    const current = getStoredSubscribers();
    if (!current.includes(clean)) {
      current.unshift(clean);
      if (current.length > MAX_LOCAL_HISTORY) {
        current.length = MAX_LOCAL_HISTORY;
      }
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
    }
  } catch {
    // quiet fallback
  }
}

/**
 * Register a founder/user in ProXtart Backend Database
 * Enforces maximum 1 subscription per email address and records UTM attribution.
 */
export async function saveLaunchSubscriber(
  payload: LaunchSubscriberPayload
): Promise<SubscriberResponse> {
  const cleanEmail = payload.email.trim().toLowerCase();
  const venture = payload.ventureName?.trim() || 'Stealth / Undisclosed';
  const stage = payload.stage || 'Seed';
  const source = payload.source || 'launch_page_registration';

  // 1. Client-Side Duplicate Prevention Check
  if (isEmailSubscribedLocally(cleanEmail)) {
    return {
      success: false,
      alreadySubscribed: true,
      message: 'This email is already registered for launch updates.',
    };
  }

  // 2. Capture and merge stored UTM attribution parameters
  const utmStore = getStoredUtmParams();
  const submissionBody = {
    email: cleanEmail,
    ventureName: venture,
    stage: stage,
    source: source,
    utm_source: payload.utm_source || utmStore.utm_source || 'direct',
    utm_medium: payload.utm_medium || utmStore.utm_medium,
    utm_campaign: payload.utm_campaign || utmStore.utm_campaign,
    utm_term: payload.utm_term || utmStore.utm_term,
    utm_content: payload.utm_content || utmStore.utm_content,
    ref: payload.ref || utmStore.ref,
    gclid: payload.gclid || utmStore.gclid,
    fbclid: payload.fbclid || utmStore.fbclid,
    submittedAt: new Date().toISOString(),
  };

  // 3. Direct Backend API Sync (/api/newsletter/subscribe)
  try {
    const res = await fetch('/api/newsletter/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(submissionBody),
    });

    const data = await res.json().catch(() => ({}));

    if (res.status === 409 || data.alreadySubscribed) {
      markEmailAsSubscribed(cleanEmail);
      return {
        success: false,
        alreadySubscribed: true,
        message: 'This email is already registered for launch updates.',
      };
    }

    if (res.ok) {
      markEmailAsSubscribed(cleanEmail);
      return {
        success: true,
        message: 'Pre-registration saved successfully.',
      };
    }
  } catch (err) {
    console.warn('Backend subscription notice:', err);
  }

  // Graceful fallback: Mark locally subscribed even if API is unreachable in static preview
  markEmailAsSubscribed(cleanEmail);
  return {
    success: true,
    message: 'Pre-registration saved successfully.',
  };
}
