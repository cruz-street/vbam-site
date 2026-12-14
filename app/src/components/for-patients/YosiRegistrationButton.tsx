'use client';

interface Props {
  href: string;
  formId: string;
  label: string;
  /** Adds link_location to the registration_start event (e.g. 'thank_you_register_another'). */
  linkLocation?: string;
  /** Secondary = outlined pill, same as the Text button. */
  variant?: 'primary' | 'secondary';
  showArrow?: boolean;
}

/**
 * Opens Yosi's hosted registration form in a new tab and counts the click as
 * registration_start (same event name the Jotform embed used). Count only: no
 * patient data. The href is used exactly as configured; no params appended.
 */
export default function YosiRegistrationButton({
  href,
  formId,
  label,
  linkLocation,
  variant = 'primary',
  showArrow = true,
}: Props) {
  const secondary = variant === 'secondary';
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: 'registration_start',
          practice: 'vbam',
          form_id: formId,
          ...(linkLocation ? { link_location: linkLocation } : {}),
        });
      }}
      className={
        secondary
          ? 'font-archivo font-[600] text-vbam-atlantic border-2 border-vbam-atlantic hover:bg-vbam-sand transition-colors inline-flex items-center justify-center gap-2 rounded-full min-h-[48px]'
          : 'btn-primary font-archivo font-[600] transition-colors inline-flex items-center justify-center gap-2 rounded-full min-h-[48px]'
      }
      style={{ fontSize: 14, padding: secondary ? '12px 28px' : '14px 28px' }}
    >
      {label}
      {showArrow ? ' →' : ''}
    </a>
  );
}
