import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/shared/PageHero';
import ScrollReveal from '@/components/shared/ScrollReveal';
import RegistrationThankYouTracking from '@/components/for-patients/RegistrationThankYouTracking';
import { NEW_PATIENT_REGISTRATION } from '@/content/for-patients';
import YosiRegistrationButton from '@/components/for-patients/YosiRegistrationButton';
import CrossPracticeRegistrationLink from '@/components/for-patients/CrossPracticeRegistrationLink';
import SocialStrip from '@/components/for-patients/SocialStrip';
import { CALL_LINE, TEXT_LINE } from '@/lib/contact';

const iconProps = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };
const PhoneIcon = () => (
  <svg {...iconProps}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" /></svg>
);
const BubbleIcon = () => (
  <svg {...iconProps}><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.5-4.6A8 8 0 1 1 21 12Z" /></svg>
);

// Post-submission page Yosi redirects to. Not indexed, not in the sitemap, not in nav.
export const metadata: Metadata = {
  title: 'Registration Received',
  description: 'Thank you for registering with Vero Beach Adult Medicine.',
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://verobeachadultmedicine.com/for-patients/new-patient-registration/thank-you/' },
};

export default function RegistrationThankYouPage() {
  const { thankYou, formId, formUrl, pediatricsFormUrl, pediatricsFormId } = NEW_PATIENT_REGISTRATION;
  // After the port, call and text share one number: show it once with two buttons.
  const sameLine = TEXT_LINE.tel === CALL_LINE.tel;

  return (
    <main>
      <RegistrationThankYouTracking formId={formId} />
      <PageHero
        eyebrow={thankYou.eyebrow}
        heading={thankYou.heading}
        headingItalic={thankYou.headingItalic}
        subhead={thankYou.subhead}
      />

      <section className="bg-vbam-foam" style={{ padding: 'clamp(40px, 6vw, 80px) 0' }}>
        <div className="max-w-[860px] mx-auto px-5 sm:px-8 md:px-12">
          <ScrollReveal>
            <div
              className="bg-white text-center"
              style={{ borderRadius: 12, padding: 'clamp(28px, 5vw, 48px) 24px', border: '1px solid rgba(10,61,74,.08)', boxShadow: '0 1px 2px rgba(10,61,74,.04)' }}
            >
              <span
                aria-hidden="true"
                className="inline-flex items-center justify-center rounded-full bg-vbam-sea-glass/20 text-vbam-inlet"
                style={{ width: 52, height: 52, marginBottom: 18 }}
              >
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
              </span>
              <h2 className="font-fraunces font-[400] text-vbam-atlantic" style={{ fontSize: 26, lineHeight: 1.2, marginBottom: 14 }}>
                {thankYou.nextHeading}
              </h2>
              <p className="font-inter font-[300] text-vbam-atlantic/[.78] mx-auto" style={{ fontSize: 15, lineHeight: 1.7, maxWidth: 520, marginBottom: 22 }}>
                {thankYou.nextBody}
              </p>
              {sameLine ? (
                <>
                  <div className="flex gap-3 justify-center" style={{ marginBottom: 14 }}>
                    <a
                      href={`tel:${CALL_LINE.tel}`}
                      aria-label={`Call us at ${CALL_LINE.display}`}
                      className="btn-primary font-archivo font-[600] transition-colors inline-flex items-center justify-center gap-2 rounded-full min-h-[48px]"
                      style={{ fontSize: 15, padding: '12px 24px' }}
                    >
                      <PhoneIcon /> Call
                    </a>
                    <a
                      href={`sms:${TEXT_LINE.tel}`}
                      aria-label={`Text us at ${TEXT_LINE.display}`}
                      className="font-archivo font-[600] text-vbam-atlantic border-2 border-vbam-atlantic hover:bg-vbam-sand transition-colors inline-flex items-center justify-center gap-2 rounded-full min-h-[48px]"
                      style={{ fontSize: 15, padding: '10px 24px' }}
                    >
                      <BubbleIcon /> Text
                    </a>
                  </div>
                  <p className="font-fraunces font-[500] text-vbam-atlantic" style={{ fontSize: 22, marginBottom: 22 }}>
                    {CALL_LINE.display}
                  </p>
                </>
              ) : (
                <p className="font-fraunces font-[500] text-vbam-atlantic" style={{ fontSize: 18, marginBottom: 22 }}>
                  Call <a href={`tel:${CALL_LINE.tel}`}>{CALL_LINE.display}</a> or text <a href={`sms:${TEXT_LINE.tel}`}>{TEXT_LINE.display}</a>
                </p>
              )}
              {formUrl && (
                <div style={{ marginBottom: 14 }}>
                  <YosiRegistrationButton
                    href={formUrl}
                    formId={formId}
                    label={thankYou.registerAnotherLabel}
                    linkLocation="thank_you_register_another"
                    variant="secondary"
                    resetCountedFlag
                    showArrow={false}
                  />
                </div>
              )}
              {pediatricsFormUrl && pediatricsFormId && (
                <div style={{ marginBottom: 10 }}>
                  <CrossPracticeRegistrationLink href={pediatricsFormUrl} formId={pediatricsFormId} label={thankYou.childLabel} />
                </div>
              )}
              <Link
                href="/"
                className="font-archivo font-[600] text-vbam-inlet underline underline-offset-4 hover:text-vbam-atlantic transition-colors inline-block py-3"
                style={{ fontSize: 14, letterSpacing: '0.02em' }}
              >
                {thankYou.backLabel} →
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <SocialStrip />
    </main>
  );
}
