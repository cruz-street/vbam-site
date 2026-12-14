import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/shared/PageHero';
import ScrollReveal from '@/components/shared/ScrollReveal';
import RegistrationThankYouTracking from '@/components/for-patients/RegistrationThankYouTracking';
import { NEW_PATIENT_REGISTRATION } from '@/content/for-patients';
import { CALL_LINE, TEXT_LINE } from '@/lib/contact';

// Post-submission page Yosi redirects to. Not indexed, not in the sitemap, not in nav.
export const metadata: Metadata = {
  title: 'Registration Received',
  description: 'Thank you for registering with Vero Beach Adult Medicine.',
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://verobeachadultmedicine.com/for-patients/new-patient-registration/thank-you/' },
};

export default function RegistrationThankYouPage() {
  const { thankYou, formId } = NEW_PATIENT_REGISTRATION;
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
              <h2 className="font-fraunces font-[400] text-vbam-atlantic" style={{ fontSize: 26, lineHeight: 1.2, marginBottom: 14 }}>
                {thankYou.nextHeading}
              </h2>
              <p className="font-inter font-[300] text-vbam-atlantic/[.78] mx-auto" style={{ fontSize: 15, lineHeight: 1.7, maxWidth: 520, marginBottom: 22 }}>
                {thankYou.nextBody}
              </p>
              <div className="flex gap-3 flex-wrap justify-center" style={{ marginBottom: 22 }}>
                <a
                  href={`tel:${CALL_LINE.tel}`}
                  className="btn-primary font-archivo font-[600] transition-colors inline-flex items-center gap-2 rounded-full"
                  style={{ fontSize: 14, padding: '12px 24px' }}
                >
                  Call {CALL_LINE.display}
                </a>
                <a
                  href={`sms:${TEXT_LINE.tel}`}
                  className="font-archivo font-[600] text-vbam-atlantic border border-vbam-atlantic/30 hover:border-vbam-atlantic/60 transition-colors rounded-full inline-flex items-center gap-2"
                  style={{ fontSize: 14, padding: '12px 24px', background: 'rgba(255,255,255,0.6)' }}
                >
                  Text {TEXT_LINE.display}
                </a>
              </div>
              {sameLine && (
                <p className="font-inter font-[300] text-vbam-atlantic/65" style={{ fontSize: 13, marginBottom: 18 }}>
                  One number for calls and texts.
                </p>
              )}
              <Link
                href="/"
                className="font-archivo font-[600] text-vbam-coral hover:text-vbam-inlet transition-colors"
                style={{ fontSize: 13, letterSpacing: '0.02em' }}
              >
                {thankYou.backLabel} →
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
