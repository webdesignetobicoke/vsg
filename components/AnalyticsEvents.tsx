'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { track } from '@/lib/analytics';

// Site-wide automatic tracking (mounted once in app/layout.tsx):
//  - link_click      every internal link (with where on the page it was: nav / footer / content)
//  - cta_click       the orange / outline call-to-action buttons
//  - outbound_click  links to other websites
//  - email_click / phone_click   mailto: and tel: links
//  - file_download   PDFs and other documents
//  - scroll_depth    25 / 50 / 75 / 100 % of each page
// Page views, and 90% scroll, are already collected by GA4 itself.

const FILE_RE = /\.(pdf|docx?|xlsx?|pptx?|zip|csv)$/i;

export default function AnalyticsEvents() {
  const pathname = usePathname();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.('a');
      if (!el) return;
      const text = (el.textContent || el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 80);
      const href = el.getAttribute('href') || '';

      if (href.startsWith('mailto:')) return track('email_click', { email: href.slice(7).split('?')[0], link_text: text });
      if (href.startsWith('tel:')) return track('phone_click', { phone: href.slice(4), link_text: text });
      if (!href || href.startsWith('#') || href.startsWith('javascript:')) return;

      let url: URL;
      try {
        url = new URL(el.href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return track('outbound_click', { link_url: url.href, link_domain: url.hostname, link_text: text });
      if (FILE_RE.test(url.pathname)) track('file_download', { file_name: decodeURIComponent(url.pathname.split('/').pop() || ''), link_url: url.pathname });

      const area = el.closest('nav, header') ? 'nav' : el.closest('footer') ? 'footer' : 'content';
      track('link_click', { link_text: text, link_url: url.pathname + url.hash, link_area: area, page_path: window.location.pathname });
      if (/\bbtn-(primary|outline)\b/.test(el.className)) {
        track('cta_click', { link_text: text, link_url: url.pathname + url.hash, link_area: area, page_path: window.location.pathname });
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  // scroll depth, reset on every page change
  useEffect(() => {
    const fired = new Set<number>();
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const pct = ((window.scrollY || doc.scrollTop) / scrollable) * 100;
      for (const mark of [25, 50, 75, 100]) {
        if (pct >= mark - (mark === 100 ? 2 : 0) && !fired.has(mark)) {
          fired.add(mark);
          track('scroll_depth', { percent: mark, page_path: pathname });
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  return null;
}
