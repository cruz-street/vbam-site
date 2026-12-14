'use client';

import { useEffect } from 'react';
import { REGISTRATION_COUNTED_KEY as SESSION_KEY } from '@/lib/registration';

/**
 * Counts one completed registration when the patient lands here after Yosi's
 * form. Count only: it never reads location.search or location.hash (Yosi may
 * append parameters we cannot see), and it replaces the URL with the clean path
 * so GA4's page_location carries no query string. Deduped per browser session
 * so a refresh does not double count.
 */
export default function RegistrationThankYouTracking({ formId }: { formId: string }) {
  useEffect(() => {
    let alreadyCounted = false;
    try {
      alreadyCounted = window.sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      // Storage blocked: fall through and count once for this page view.
    }

    if (!alreadyCounted) {
      try {
        window.sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // ignore
      }
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'registration_submit', practice: 'vbam', form_id: formId });
    }

    // Always strip whatever came after the path, counted or not.
    window.history.replaceState(null, '', window.location.pathname);
  }, [formId]);

  return null;
}
