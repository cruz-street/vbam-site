import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/shared/PageHero';
import ScrollReveal from '@/components/shared/ScrollReveal';
import LinkPhrase from '@/components/shared/LinkPhrase';
import ReviewsSection from '@/components/home/ReviewsSection';
import { ABOUT_HERO, DR_STEWART, ABOUT_CTA } from '@/content/about';
import { buildBreadcrumbJsonLd } from '@/lib/breadcrumb-schema';

export const metadata: Metadata = {
  title: 'About the Practice',
  description: "Vero Beach Adult Medicine — a new adult primary care practice on the Treasure Coast, led by our inaugural physician Dr. Patricia Stewart and built to grow.",
  alternates: { canonical: 'https://verobeachadultmedicine.com/about/' },
};

// Physician schema — every field traces to this page's own visible text.
// name: the page heading ("Meet Dr. Patricia Stewart."); medicalSpecialty: the
// "Board-Certified · Internal Medicine" credential badge; description: bio1,
// verbatim. No degree letters (MD/DO) — the site never states one, so none is
// asserted here. worksFor is the minimal identifying stub for the practice;
// VBAM's site-wide preferred Organization/Clinic schema type is still
// TODO — needs Jesse per organic-kb/vbam/schema-map.md, so this does not
// attempt to settle that — it only names the practice this physician works for.
const PHYSICIAN_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Physician",
  name: "Dr. Patricia Stewart",
  medicalSpecialty: "Internal Medicine",
  description: DR_STEWART.bio1,
  image: "https://verobeachadultmedicine.com/images/dr-stewart-cutout.webp",
  url: "https://verobeachadultmedicine.com/about/",
  sameAs: ["https://npiregistry.cms.hhs.gov/provider-view/1649385618"],
  worksFor: {
    "@type": "MedicalOrganization",
    "@id": "https://verobeachadultmedicine.com/#localbusiness",
    name: "Vero Beach Adult Medicine",
    url: "https://verobeachadultmedicine.com",
  },
};

const BREADCRUMB_JSON_LD = buildBreadcrumbJsonLd([
  { name: 'Home', url: 'https://verobeachadultmedicine.com/' },
  { name: 'About the Practice', url: 'https://verobeachadultmedicine.com/about/' },
]);

function DoctorPhoto({ src, alt }: { src?: string; alt?: string }) {
  return (
    <div
      className="relative overflow-hidden rounded-full mx-auto"
      style={{
        width: 'clamp(240px, 45vw, 420px)',
        height: 'clamp(240px, 45vw, 420px)',
        background: 'transparent',
        flexShrink: 0,
        boxShadow: '0 24px 64px -28px rgba(10,61,74,.3)',
        border: '1px solid rgba(10,61,74,.07)',
      }}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt ?? ''}
          className="absolute inset-0 w-full h-full"
          style={{ objectFit: 'cover', objectPosition: 'center 18%' }}
        />
      ) : (
        <div aria-hidden="true" className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 30%, #FBCF9A 0%, #F7D8B4 30%, rgba(245,241,232,.5) 65%, #E8DCC8 100%)', opacity: 0.55 }} />
      )}
    </div>
  );
}

export default function AboutPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PHYSICIAN_JSON_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_JSON_LD) }}
      />

      <PageHero
        eyebrow={ABOUT_HERO.eyebrow}
        heading={ABOUT_HERO.heading}
        headingItalic={ABOUT_HERO.headingItalic}
        subhead={ABOUT_HERO.subhead}
      />

      {/* ── Dr. Patricia Stewart ─── */}
      <section className="bg-vbam-foam" style={{ padding: 'clamp(40px, 7vw, 96px) 0' }}>
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center">
            <ScrollReveal animation="scale">
              <DoctorPhoto src="/images/dr-stewart-cutout.webp" alt="Dr. Patricia Stewart" />
            </ScrollReveal>
            <div>
              <ScrollReveal animation="left">
                <p className="font-archivo font-[700] text-vbam-coral" style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 18 }}>
                  {DR_STEWART.eyebrow}
                </p>
              </ScrollReveal>
              <ScrollReveal animation="left" delay={60}>
                <h2 className="font-fraunces font-[400] text-vbam-atlantic" style={{ fontSize: 'clamp(28px, 3.5vw, 44px)', lineHeight: 1.1, letterSpacing: '-0.015em', marginBottom: 14 }}>
                  {DR_STEWART.heading} <em className="font-cormorant italic text-grad-sunrise">{DR_STEWART.headingItalic}</em>
                </h2>
              </ScrollReveal>
              <ScrollReveal animation="left" delay={80}>
                <p className="font-cormorant italic text-vbam-inlet" style={{ fontSize: 18, lineHeight: 1.5, marginBottom: 22 }}>
                  {DR_STEWART.prelude}
                </p>
              </ScrollReveal>
              <ScrollReveal animation="left" delay={100}>
                <div className="flex flex-wrap gap-2" style={{ marginBottom: 22 }}>
                  {DR_STEWART.credentials.map(c => (
                    <span key={c} className="font-archivo font-[700] bg-vbam-sand text-vbam-inlet" style={{ fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', padding: '6px 13px', borderRadius: 999, border: '1px solid rgba(10,61,74,.08)' }}>
                      {c}
                    </span>
                  ))}
                </div>
              </ScrollReveal>
              <ScrollReveal animation="left" delay={140}>
                <p className="font-inter font-[300] text-vbam-atlantic/[.82]" style={{ fontSize: 17, lineHeight: 1.75, marginBottom: 20 }}>
                  <LinkPhrase text={DR_STEWART.bio1} phrase="adult primary care" href="/primary-care-doctors-vero-beach/" />
                </p>
                <p className="font-inter font-[300] text-vbam-atlantic/[.82]" style={{ fontSize: 17, lineHeight: 1.75, marginBottom: 22 }}>
                  {DR_STEWART.bio2}
                </p>
              </ScrollReveal>
              {DR_STEWART.closer && (
                <ScrollReveal animation="left" delay={170}>
                  <p
                    className="font-cormorant italic text-vbam-sea-glass"
                    style={{ fontSize: 19, lineHeight: 1.45, marginBottom: 24 }}
                  >
                    {DR_STEWART.closer}
                  </p>
                </ScrollReveal>
              )}
              <ScrollReveal animation="left" delay={200}>
                <Link href="/contact/#schedule" className="btn-primary font-archivo font-[600] transition-colors inline-flex items-center gap-2 rounded-full" style={{ fontSize: 13, padding: '12px 24px' }}>
                  {DR_STEWART.cta}
                </Link>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── Social proof ─── */}
      <ReviewsSection />

      {/* ── CTA ─── */}
      <section className="text-center" style={{ background: 'var(--grad-sunrise)', padding: 'clamp(40px, 6vw, 80px) 0' }}>
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 md:px-12">
          <ScrollReveal>
            <h2 className="font-fraunces font-[400] text-vbam-atlantic" style={{ fontSize: 'clamp(30px, 4vw, 48px)', lineHeight: 1.08, letterSpacing: '-0.018em', marginBottom: 14 }}>
              {ABOUT_CTA.heading}
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={80}>
            <p className="font-inter font-[300] text-vbam-atlantic/75 mx-auto" style={{ fontSize: 16, maxWidth: 480, marginBottom: 28 }}>
              {ABOUT_CTA.subhead}
            </p>
          </ScrollReveal>
          <ScrollReveal delay={140}>
            <div className="flex gap-3 justify-center flex-wrap">
              <Link href="/contact/#schedule" className="btn-primary font-archivo font-[600] transition-colors inline-flex items-center gap-2 rounded-full" style={{ fontSize: 14, padding: '14px 28px' }}>
                {ABOUT_CTA.cta}
              </Link>
              <Link
                href="/for-patients/new-patient-registration/"
                className="font-archivo font-[600] text-vbam-atlantic border border-vbam-atlantic/30 hover:border-vbam-atlantic/60 transition-colors rounded-full"
                style={{ fontSize: 14, padding: '14px 28px', background: 'rgba(245,241,232,.45)', backdropFilter: 'blur(6px)' }}
              >
                {ABOUT_CTA.cta2}
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
