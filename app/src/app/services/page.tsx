import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/shared/PageHero';
import ScrollReveal from '@/components/shared/ScrollReveal';
import LinkPhrase from '@/components/shared/LinkPhrase';
import JsonLd from '@/components/shared/JsonLd';
import FaqAccordion from '@/components/for-patients/FaqAccordion';
import { SERVICES_HERO, SERVICES_INTRO, SERVICES, SERVICES_APPROACH, SERVICES_CTA, SERVICES_FAQ_SECTION, SERVICES_FAQS } from '@/content/services';
import { buildBreadcrumbJsonLd } from '@/lib/breadcrumb-schema';

export const metadata: Metadata = {
  title: 'Primary Care Services in Vero Beach, FL',
  description: "Adult primary care in Vero Beach, FL: annual physicals, women's and men's health, chronic condition management, same-day sick visits, screenings and more.",
  alternates: { canonical: 'https://verobeachadultmedicine.com/services/' },
};

// Service catalog for the practice entity (same @id as the home page). Every
// name/description is the visible card text from content/services.json.
const servicesJsonLd = {
  '@context': 'https://schema.org',
  '@type': ['MedicalBusiness', 'MedicalClinic'],
  '@id': 'https://verobeachadultmedicine.com/#localbusiness',
  name: 'Vero Beach Adult Medicine',
  url: 'https://verobeachadultmedicine.com',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Adult primary care services',
    itemListElement: SERVICES.map((svc) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: svc.title, description: svc.body },
    })),
  },
};

// FAQPage schema mirrors SERVICES_FAQS exactly, including the booking-link
// sentence FaqAccordion appends (FaqAccordion renders every answer, hidden).
type Faq = { q: string; a: string; link?: { label: string; href: string } };
const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: (SERVICES_FAQS as Faq[]).map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: f.link ? `${f.a} ${f.link.label.replace(/\s*→$/, '')}.` : f.a,
    },
  })),
};

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: 'Home', url: 'https://verobeachadultmedicine.com/' },
  { name: 'Services', url: 'https://verobeachadultmedicine.com/services/' },
]);

export default function ServicesPage() {
  return (
    <main>
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={servicesJsonLd} />
      <JsonLd data={faqJsonLd} />
      <PageHero
        eyebrow={SERVICES_HERO.eyebrow}
        heading={SERVICES_HERO.heading}
        headingItalic={SERVICES_HERO.headingItalic}
        subhead={<LinkPhrase text={SERVICES_HERO.subhead} phrase="primary care for adults" href="/primary-care-doctors-vero-beach/" />}
      />

      {/* ── Mobile-only CTAs (above the fold of cards) ─── */}
      <div className="md:hidden bg-vbam-sand text-center" style={{ paddingBottom: 36 }}>
        <div className="flex gap-3 justify-center flex-wrap px-5">
          <Link href="/contact/#schedule" className="btn-primary font-archivo font-[600] inline-flex items-center gap-2 rounded-full" style={{ fontSize: 14, padding: '12px 22px' }}>
            Book an Appointment →
          </Link>
          <Link href="/for-patients/" className="font-archivo font-[600] text-vbam-atlantic border border-vbam-atlantic/30 hover:border-vbam-atlantic/60 transition-colors rounded-full" style={{ fontSize: 14, padding: '12px 22px' }}>
            New Patient Info
          </Link>
        </div>
      </div>

      {/* ── Intro ─── */}
      <section className="bg-vbam-sand text-center" style={{ padding: 'clamp(32px, 5vw, 64px) 0 0' }}>
        <div className="max-w-[760px] mx-auto px-5 sm:px-8 md:px-12">
          <ScrollReveal>
            <h2 className="font-fraunces font-[400] text-vbam-atlantic" style={{ fontSize: 'clamp(24px, 3vw, 34px)', lineHeight: 1.15, letterSpacing: '-0.015em', marginBottom: 18 }}>
              {SERVICES_INTRO.heading}{' '}
              <em className="font-cormorant italic text-grad-sunrise">{SERVICES_INTRO.headingItalic}</em>
            </h2>
            <p className="font-inter font-[300] text-vbam-atlantic/[.82]" style={{ fontSize: 16, lineHeight: 1.7 }}>
              <LinkPhrase text={SERVICES_INTRO.body} phrase="primary care doctor in Vero Beach" href="/primary-care-doctors-vero-beach/" />
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Service cards ─── */}
      <section className="bg-vbam-foam" style={{ padding: 'clamp(40px, 7vw, 96px) 0' }}>
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 md:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((svc, i) => (
              <ScrollReveal key={svc.title} animation="scale" delay={i * 70}>
                <div
                  className="relative overflow-hidden rounded-lg border border-vbam-atlantic/[.08] group transition-all duration-[250ms] hover:-translate-y-0.5 h-full"
                  style={{ background: '#FAF7EC', padding: '32px 26px' }}
                >
                  <div aria-hidden="true" className="absolute top-0 left-0 right-0 h-[3px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-[350ms]" style={{ background: 'var(--grad-sunrise)' }} />
                  <div aria-hidden="true" className="rounded-full" style={{ width: 32, height: 32, background: 'var(--grad-sunrise)', marginBottom: 16, opacity: 0.85 }} />
                  <h3 className="font-fraunces font-[400] text-vbam-atlantic" style={{ fontSize: 20, lineHeight: 1.2, marginBottom: 10, letterSpacing: '-0.005em' }}>
                    {svc.title}
                  </h3>
                  <p className="font-inter font-[300] text-vbam-atlantic/75" style={{ fontSize: 14, lineHeight: 1.65, marginBottom: 14 }}>
                    {svc.body}
                  </p>
                  <p className="font-inter font-[300] text-vbam-atlantic/50" style={{ fontSize: 13, lineHeight: 1.6 }}>
                    {svc.detail}
                  </p>
                  <p className="font-archivo font-[700] text-vbam-coral" style={{ fontSize: 13, marginTop: 14 }}>
                    {svc.title.startsWith("Women's") && (
                      <>
                        <Link href="/new-patients/#womens-health" className="hover:underline">
                          Women&apos;s health here →
                        </Link>
                        <br />
                      </>
                    )}
                    <Link href="/primary-care-doctors-vero-beach/" className="hover:underline">
                      Primary care in Vero Beach →
                    </Link>
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Medicare AWV FAQ ─── */}
      <section className="bg-vbam-foam" style={{ padding: 'clamp(40px, 7vw, 96px) 0' }}>
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 md:px-12">
          <ScrollReveal>
            <h2 className="font-fraunces font-[400] text-vbam-atlantic text-center" style={{ fontSize: 'clamp(28px, 3.5vw, 44px)', lineHeight: 1.1, letterSpacing: '-0.015em', marginBottom: 32 }}>
              {SERVICES_FAQ_SECTION.heading}{' '}
              <em className="font-cormorant italic text-grad-sunrise">{SERVICES_FAQ_SECTION.headingItalic}</em>
            </h2>
          </ScrollReveal>
          <FaqAccordion faqs={SERVICES_FAQS as Faq[]} />
        </div>
      </section>

      {/* ── Approach section ─── */}
      <section className="bg-vbam-sand text-center" style={{ padding: 'clamp(40px, 7vw, 96px) 0' }}>
        <div className="max-w-[760px] mx-auto px-5 sm:px-8 md:px-12">
          <ScrollReveal>
            <h2 className="font-fraunces font-[400] text-vbam-atlantic" style={{ fontSize: 'clamp(28px, 3.5vw, 44px)', lineHeight: 1.1, letterSpacing: '-0.015em', marginBottom: 28 }}>
              {SERVICES_APPROACH.heading}{' '}
              <em className="font-cormorant italic text-grad-sunrise">{SERVICES_APPROACH.headingItalic}</em>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={80}>
            <p className="font-inter font-[300] text-vbam-atlantic/[.82] mx-auto" style={{ fontSize: 17, lineHeight: 1.75, maxWidth: 640, marginBottom: 20 }}>
              {SERVICES_APPROACH.body}
            </p>
          </ScrollReveal>
          <ScrollReveal delay={140}>
            <p className="font-cormorant italic text-vbam-coral mx-auto" style={{ fontSize: 22, lineHeight: 1.45, maxWidth: 560 }}>
              <span className="font-archivo not-italic text-vbam-coral/40 mr-3">—</span>
              {SERVICES_APPROACH.pullQuote}
              <span className="font-archivo not-italic text-vbam-coral/40 ml-3">—</span>
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── CTA ─── */}
      <section className="text-center" style={{ background: 'var(--grad-sunrise)', padding: 'clamp(40px, 6vw, 80px) 0' }}>
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 md:px-12">
          <ScrollReveal>
            <h2 className="font-fraunces font-[400] text-vbam-atlantic" style={{ fontSize: 'clamp(30px, 4vw, 48px)', lineHeight: 1.08, letterSpacing: '-0.018em', marginBottom: 14 }}>
              {SERVICES_CTA.heading}{' '}
              <em className="font-cormorant italic">{SERVICES_CTA.headingItalic}</em>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={80}>
            <p className="font-inter font-[300] text-vbam-atlantic/75 mx-auto" style={{ fontSize: 16, maxWidth: 480, marginBottom: 28 }}>
              {SERVICES_CTA.subhead}
            </p>
          </ScrollReveal>
          <ScrollReveal delay={140}>
            <div className="flex gap-3 justify-center flex-wrap">
              <Link href="/contact/#schedule" className="btn-primary font-archivo font-[600] transition-colors inline-flex items-center gap-2 rounded-full" style={{ fontSize: 14, padding: '14px 28px' }}>
                {SERVICES_CTA.cta1}
              </Link>
              <Link href="/for-patients/" className="font-archivo font-[600] text-vbam-atlantic border border-vbam-atlantic/30 hover:border-vbam-atlantic/60 transition-colors rounded-full" style={{ fontSize: 14, padding: '14px 28px', background: 'rgba(245,241,232,.45)', backdropFilter: 'blur(6px)' }}>
                {SERVICES_CTA.cta2}
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
