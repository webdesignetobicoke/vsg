// Small helper for sending custom events to Google Analytics 4 (gtag, already loaded in app/layout.tsx)
// and to Google Tag Manager's dataLayer (so GTM triggers can use the same events).
// Safe to call anywhere on the client; does nothing on the server or if the scripts are blocked.

type Value = string | number | boolean | undefined | Record<string, unknown>[];
export type EventParams = Record<string, Value>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function track(event: string, params: EventParams = {}) {
  if (typeof window === 'undefined') return;
  const clean = Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined));
  try {
    window.gtag?.('event', event, clean);
    window.dataLayer?.push({ event: `vsg_${event}`, ...clean });
  } catch {
    // analytics must never break the site
  }
}
