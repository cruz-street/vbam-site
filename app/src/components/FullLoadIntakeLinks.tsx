'use client';

import { useEffect } from 'react';

// Pages where the ad pixels are switched off in Google Tag Manager (registration, for-patients, new-patients, contact).
// Keep this in step with the Page Path rule on the "EXCLUDE - patient intake
// pages" trigger in GTM.
const INTAKE_PATHS = /^\/(for-patients|new-patients|contact)(\/|$)/i;

/**
 * One sitewide listener. A click on an ordinary link to a patient-intake page
 * loads that page fresh from the server instead of switching pages inside the
 * running site. Tag Manager only decides which tags run when a page loads, so a
 * fresh load is what keeps the ad pixels off those pages for visitors who
 * arrive by clicking from another page. Left alone: new-tab and modified
 * clicks, downloads, other sites, and links that stay on the current page
 * (including # jumps). Sends nothing and renders nothing.
 */
export default function FullLoadIntakeLinks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href]');
      if (!a || a.hasAttribute('download')) return;
      if (a.target && a.target !== '_self') return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (!INTAKE_PATHS.test(url.pathname)) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;
      // Next's <Link> skips its own navigation when the click is already
      // default-prevented, so the browser does a normal page load instead.
      e.preventDefault();
      window.location.assign(url.href);
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return null;
}
