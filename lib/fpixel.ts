export const FB_PIXEL_ID =
  process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID || "2400867740659768";

const LEAD_TRACKED_STORAGE_KEY = "fbq_lead_tracked";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}

/** Fires a standard Meta Pixel PageView event. */
export function pageview(): void {
  if (typeof window === "undefined" || typeof window.fbq !== "function") {
    return;
  }
  window.fbq("track", "PageView");
}

/** Fires a standard Meta Pixel event (e.g. Lead, Contact, CompleteRegistration). */
export function trackEvent(
  name: string,
  options: Record<string, unknown> = {}
): void {
  if (typeof window === "undefined" || typeof window.fbq !== "function") {
    return;
  }
  window.fbq("track", name, options);
}

/** Marks that a Lead event was just fired prior to redirecting to /thankyou. */
export function markLeadTracked(): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.sessionStorage.setItem(LEAD_TRACKED_STORAGE_KEY, "1");
  } catch {
    // Ignore storage access errors in restricted browsing contexts.
  }
}

/**
 * Returns true if a Lead event was already tracked right before redirecting
 * to /thankyou, clearing the flag so future visits fire normally.
 */
export function consumeLeadTracked(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  try {
    const tracked = window.sessionStorage.getItem(LEAD_TRACKED_STORAGE_KEY);
    if (tracked === "1") {
      window.sessionStorage.removeItem(LEAD_TRACKED_STORAGE_KEY);
      return true;
    }
  } catch {
    // Ignore storage access errors in restricted browsing contexts.
  }
  return false;
}
