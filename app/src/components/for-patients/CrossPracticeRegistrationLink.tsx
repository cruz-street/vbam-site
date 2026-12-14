'use client';

import { REGISTRATION_COUNTED_KEY } from '@/lib/registration';

interface Props {
  href: string;
  formId: string;
  label: string;
}

/**
 * Low-emphasis text link to Vero Beach Pediatrics' Yosi registration, for a
 * child in the family. Opens in a new tab, counts a registration_start for
 * practice 'vbp' (count only, no patient data) and clears the "already counted"
 * flag so a second completed registration in this session counts again.
 */
export default function CrossPracticeRegistrationLink({ href, formId, label }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        try {
          window.sessionStorage.removeItem(REGISTRATION_COUNTED_KEY);
        } catch {
          // Storage blocked: nothing to clear.
        }
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: 'registration_start',
          practice: 'vbp',
          form_id: formId,
          link_location: 'thank_you_cross_practice',
        });
      }}
      className="font-inter font-[400] text-vbam-inlet underline underline-offset-4 hover:text-vbam-atlantic transition-colors inline-flex items-center justify-center min-h-[44px] px-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vbam-inlet"
      style={{ fontSize: 14, lineHeight: 1.4 }}
    >
      {label}
    </a>
  );
}
