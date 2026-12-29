'use client';

import { useEffect } from 'react';
import { track, type EventParams } from '@/lib/analytics';

// Fires one conversion event when a thank-you page is shown, without counting refreshes or direct visits.
//  flagKey: only fire if the form set this sessionStorage flag just before redirecting (the flag is used up, and its value is sent as `flagParam`).
//  onceKey: only fire once per browser for this id (e.g. a Stripe payment id).
export default function ConversionTracker({
  event,
  params,
  flagKey,
  flagParam,
  onceKey,
}: {
  event: string;
  params?: EventParams;
  flagKey?: string;
  flagParam?: string;
  onceKey?: string;
}) {
  useEffect(() => {
    const extra: EventParams = {};
    try {
      if (flagKey) {
        const flag = sessionStorage.getItem(flagKey);
        if (flag === null) return;
        sessionStorage.removeItem(flagKey);
        if (flagParam) extra[flagParam] = flag;
      }
      if (onceKey) {
        const key = `vsg_tracked_${onceKey}`;
        if (localStorage.getItem(key)) return;
        localStorage.setItem(key, '1');
      }
    } catch {
      // storage blocked: still count the conversion
    }
    track(event, { ...params, ...extra });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
