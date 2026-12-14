import ScrollReveal from '@/components/shared/ScrollReveal';
import { SOCIAL_STRIP } from '@/content/social-strip';

/**
 * "Follow along" strip: static self-hosted images that link out to the
 * practice's own Facebook/Instagram pages. No embeds, scripts or pixels.
 */
export default function SocialStrip() {
  const { eyebrow, heading, headingItalic, subtext, pages, images } = SOCIAL_STRIP;
  const pageList = [
    { label: 'Facebook', href: pages.facebook, icon: 'facebook' as const },
    { label: 'Instagram', href: pages.instagram, icon: 'instagram' as const },
  ];

  return (
    <section className="bg-vbam-sand/60" style={{ padding: 'clamp(40px, 6vw, 80px) 0' }}>
      <div className="max-w-[1040px] mx-auto px-5 sm:px-8 md:px-12 text-center">
        <ScrollReveal>
          <p className="font-archivo font-[700] text-vbam-coral" style={{ fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 14 }}>
            {eyebrow}
          </p>
          <h2 className="font-fraunces font-[400] text-vbam-atlantic" style={{ fontSize: 'clamp(26px, 3.4vw, 36px)', lineHeight: 1.15, letterSpacing: '-0.015em', marginBottom: 12 }}>
            {heading} <em className="font-cormorant italic text-grad-sunrise">{headingItalic}</em>
          </h2>
          <p className="font-inter font-[300] text-vbam-atlantic/[.78] mx-auto" style={{ fontSize: 15, lineHeight: 1.65, maxWidth: 480, marginBottom: 28 }}>
            {subtext}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={80}>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 max-w-[300px] sm:max-w-none mx-auto" style={{ marginBottom: 24 }}>
            {images.map((img) => (
              <li key={img.src}>
                <a
                  href={pages[img.platform as 'facebook' | 'instagram']}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${img.alt} (opens our ${img.platform === 'instagram' ? 'Instagram' : 'Facebook'} page in a new tab)`}
                  className="block aspect-square overflow-hidden rounded-lg border border-vbam-atlantic/[.08] hover:shadow-lg hover:border-vbam-atlantic/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vbam-inlet transition-shadow"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.src} alt="" width={720} height={720} loading="lazy" className="w-full h-full object-cover block" />
                </a>
              </li>
            ))}
          </ul>
          <div className="flex gap-3 justify-center flex-wrap">
            {pageList.map((p) => (
              <a
                key={p.label}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.label} (opens in a new tab)`}
                className="font-archivo font-[600] text-vbam-atlantic border border-vbam-atlantic/30 hover:border-vbam-atlantic/60 transition-colors rounded-full inline-flex items-center gap-2"
                style={{ fontSize: 13, padding: '10px 18px', background: 'rgba(255,255,255,0.6)' }}
              >
                {p.icon === 'facebook' ? (
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M14 9h3V6h-3c-1.66 0-3 1.34-3 3v2H9v3h2v6h3v-6h2.5l.5-3H14V9.5c0-.28.22-.5.5-.5z" />
                  </svg>
                ) : (
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
                  </svg>
                )}
                {p.label}
              </a>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
