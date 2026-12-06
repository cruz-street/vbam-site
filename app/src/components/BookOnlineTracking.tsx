'use client';

import { useEffect } from 'react';
import { BOOK_ONLINE } from '@/lib/contact';

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/**
 * One sitewide listener for every link to the online booking page. Pushes a
 * dataLayer event; GTM forwards it to GA4. Counts clicks on the link, not
 * completed bookings. Sends nothing about the person. Renders nothing.
 */
export default function BookOnlineTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href]');
      if (!a || a.getAttribute('href') !== BOOK_ONLINE.href) return;
      window.dataLayer?.push({
        event: 'book_online_click',
        page_path: window.location.pathname,
        link_url: BOOK_ONLINE.href,
      });
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return null;
}
