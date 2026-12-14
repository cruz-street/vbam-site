# Site Decisions

Newest entry first.

## 2026-12-14 — Thank-you strip: evergreen square image-only cards; "Register another person"

**Decision:** The social strip shows 3 image-only square (1:1) cards (1:1 for VBAM per Alex; VBP uses 4:5) (Meet Dr. Stewart, a patient testimonial with no name or photo, Annual Physical), each linking to the practice's Facebook page, with the small Facebook and Instagram links kept in the header row. Seasonal graphics (Mammograms at 40) and graphics with a phone number baked in are left out. The two carousel slides are native squares and are shown as-is; the testimonial, only approved at 4:5, is padded to square with the brand Foam colour rather than cropped. The thank-you card gains a secondary "Register another person" button (adults of any household can register another adult) that reuses the Yosi link, fires `registration_start` with `link_location: 'thank_you_register_another'`, and clears the sessionStorage "counted" flag.

**Why:** Evergreen content does not go stale on a page that stays live. Showing the full approved graphic avoids cutting text. Clearing the flag lets a second completed registration in the same session count.

**Caveats:** The link opens in a new tab with `noopener`, and a new tab starts with empty sessionStorage, so the redirect back to the thank-you page in that tab counts regardless; the clear only matters if the patient comes back in the original tab. The testimonial graphic says "23 reviews and counting" and will date. The two carousel slides still show their slide-position dots.

---

## 2026-12-14 — Thank-you page: one-number contact buttons and a static social strip

**Decision:** The thank-you page offers Call and Text icon buttons with the shared number printed once, and no "keep medical details out of texts" line. A "Follow along" strip shows 4 static images served from `public/images/social/` that link to the practice's own Facebook page (plus Facebook and Instagram links). Images and links live in `content/social-strip.json` so they can be rotated.

**Why:** Alex confirmed texting through Yosi's secure messaging is fine, and call and text are one number after the port, so repeating it would be noise. The strip keeps HIPAA-safe rules: static self-hosted images only, no embeds, third-party scripts, pixels or comment feeds, and no hotlinking.

**Alternatives considered:** Reusing `SocialFeedSection` (Meta API fetch, images hotlinked from Meta's CDN, third-party requests). Embedding the Facebook Page plugin (already used on home via `FacebookUpdates`; an iframe to facebook.com, not acceptable here). Linking images to individual post permalinks (not guessed, not available).

**Notes:** The GTM base container loads on every page including the thank-you page, which is needed for the `registration_submit` event. Any pixel tags in GTM would fire there too; check the GTM triggers exclude this page for ad pixels. Image picks are graphics only (no people, no legible patient data).

---

## 2026-12-14 — New patient registration moves from Jotform to Yosi; thank-you page counts completions

**Decision:** The registration page drops the Jotform iframe and shows a button that opens Yosi's hosted form (`https://webapp.yosicare.com/?pid=365503`) in a new tab. Clicking pushes `registration_start`. Yosi redirects patients to `/for-patients/new-patient-registration/thank-you/` after they submit; that page pushes one `registration_submit` (`practice: 'vbam'`, `form_id: 'yosi-365503'`) per browser session (sessionStorage) and then calls `history.replaceState` to the clean path. Page is noindex, nofollow, absent from the sitemap and nav. Authorised by Jesse Cruz 2026-12-14 at Alex Robbins's request.

**Why:** Yosi's web form cannot be iframed, so a link is the only option. Reusing the Jotform event names and `form_id` pattern keeps existing GA4 and Ads conversions working. The thank-you page never reads `location.search` or `location.hash` because Yosi may append parameters we cannot see, and stripping the URL keeps them out of GA4 `page_location`. Count only: no names, values or PHI.

**Alternatives considered:** Keeping Jotform alongside Yosi (two intake systems, split counts). Embedding Yosi's scheduling widget as on `/contact/` (a different Yosi product, not the registration form). Counting on button click only (counts starts, not completions). Appending UTMs to the Yosi link (rejected: Yosi's handling of unknown parameters is unverified).

**Consequences and open items:**
- Counting depends on Yosi's redirect being configured to the thank-you URL. A patient who closes the tab before the redirect is not counted. Not tested against live Yosi.
- Attribution across the Yosi hop (ad click to completed registration) depends on a GA4 referral exclusion for `webapp.yosicare.com`, set in GA4 admin (Alex or Jesse). Without it a returning patient can start a new session attributed to Yosi as a referral. `click-attribution.ts` still captures UTMs site-wide but nothing forwards them into Yosi, so Yosi's own records carry no UTM data.
- `registration_submit` fired by Jotform previously carried `form_id: 262025447324048`; Yosi uses `yosi-365503`. Reports that filter on the old id need updating.
- Reassurance copy no longer claims HIPAA-compliant encryption: no Yosi security claim has been sourced.
- Careers keeps its Jotform embed (`CareersRoles`, `careers.json`).

---

## 2026-10-09 — Replace the Klara link with a plain "Text or call us" pop-up

**Decision:** Remove the link to Klara's hosted widget. The floating button opens a native `<dialog>` with the text line, the call line, hours and a no-medical-details notice. Text and call numbers live in one file (`lib/contact.ts`) with a `pre-port` / `post-port` setting.

**Why:** The Klara contract ends 2026-10-31 and texting moves to Yosi. The pop-up needs no third-party code, so it can't render blank like the old embedded script, and the same component works before and after the number port. Desktops can't place calls or send texts, so numbers are always shown and tap buttons appear on touch devices only.

**Alternatives considered:** Linking straight to `sms:` and `tel:` with no pop-up (no room for hours or the notice). A third-party embed (new vendor code, same blank-render risk). Keeping the text line and call line in `contact.json` only (no single switch for the port).

**Wording:** Does not promise "secure messaging."

---

## 2026-09-14 — Referrer capture for organic attribution, alongside the existing UTM/click-ID mechanism

**Decision:** Extend `click-attribution.ts` to also capture `document.referrer`'s origin (e.g. `https://m.facebook.com`) on first landing, stored and forwarded into the Jotform submission the same way as the existing `utm_*`/click-ID params (new hidden field `landing_referrer`). Only captured when the referrer's hostname differs from the current site's (so internal page-to-page navigation never overwrites the real entry referrer), and never overwrites an already-stored value within the TTL window — same discipline as the existing params.

**Why:** Organic social captions (Instagram/Facebook) can't carry a visible UTM-tagged link without reading strangely to a real person — a query string appended to a caption link looks like spam. Referrer detection sidesteps this entirely: no visible link change needed, works off the browser's own behavior. GA4 already classifies this same signal as "facebook.com / referral" at the session level; this closes the gap so a *registration*, not just a session, can carry that same signal.

**Known limitations, accepted:** Instagram's in-app browser is known to strip or obscure the real referrer more often than Facebook's does, so this will be less reliable on Instagram than Facebook — a platform limitation, not something fixable here. It also only identifies the referring domain, not which specific post or story drove the click — post-level detail still needs a real UTM tag (Stories can carry one invisibly via the link sticker). And it does nothing for SMS, QR, or print, which never have a referring webpage at all — those channels need `utm_source` set explicitly on a real link.

**Scoped deliberately to Facebook/Instagram only.** The Labor Day campaign's short-link/QR pattern (`docs/campaigns/`, PR #18) was considered as a companion piece for Klara SMS, but that pattern was never actually used after Labor Day and its branch was intentionally left unmerged — not brought back in here. SMS attribution stays a separate, open question rather than reviving unused infrastructure to solve it.

**Note (rebase, 2026-09-17):** this entry documents the `landing_referrer` decision itself (why/how/limitations); the entry directly below records that the field shipped and was confirmed live via the Jotform API. Kept both — they're complementary, not conflicting.

---

## 2026-09-08 — Attribution: `source=` parameter withdrawn in favor of the click-ID capture (PR #16)

**Decision:** Links no longer carry a non-standard `source=` query parameter for attribution. Registration attribution instead relies entirely on the click-ID capture merged in PR #16 (`app/src/lib/click-attribution.ts` + `ClickAttribution.tsx`), which reads the standard `utm_*` keys plus ad click IDs (`gclid`, `gbraid`, `wbraid`, `msclkid`) off the landing page and forwards them into the Jotform submission. Anything needing attribution is named with `utm_campaign`, not a separate `source` value. See `docs/attribution.md` for the full mechanism and naming convention.

**Why:** An earlier design (hidden `source` field forwarded through `JotformEmbed.tsx`) worked only for a visitor who lands directly on the registration page — anyone who arrives on the homepage or elsewhere first and navigates to registration afterward lost the attribution entirely, which is the majority path for paid traffic. PR #16 captures on first landing and persists the value (`localStorage`, 90-day TTL) so it survives that hop, and it captures click IDs at the same time — useful now that paid search is coming in-house. Consolidating on one mechanism means every channel is attributed the same way, instead of parallel systems.

**Consequence:** `source=` is dead as a parameter name — the click-ID capture reads only `utm_*` keys, click IDs, and (as of 2026-09-14) the landing referrer, so a `source=` value is silently discarded and produces no attribution. Every link needing attribution must use `utm_campaign` (and `utm_source`/`utm_medium`/`utm_content` as appropriate) instead.

**Update, 2026-09-14:** the hidden fields on the Jotform form (`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `gclid`, `gbraid`, `wbraid`, `msclkid`, `landing_referrer`) are now confirmed live and correctly named — verified via the Jotform API and against real captured submissions. No longer the open item this entry originally flagged.

**Alternatives considered:** Keep the hidden `source` field approach and add campaign-specific fields per campaign (rejected — doesn't generalize, and duplicates what PR #16 already does for paid search).

---

## 2026-05-28 — New-patient intake: Jotform Gold (Path A, secure-link delivery) as 4-month bridge to Yosi/Athena

**Decision:** Stand up a HIPAA-compliant new-patient registration form on **Jotform Gold** ($99/mo, signed BAA) as an interim solution until the planned **Yosi → Athena** integration goes live. Form is embedded at `/for-patients/new-patient-registration/` using Jotform's Smart Embed (iframe + `jotformEmbedHandler` autoresize script via Next.js `<Script>`). Submissions notify `careteam@verobeachadultmedicine.com` (M365 shared mailbox, covered under Microsoft's BAA) — Path A: notification email contains a secure login link, **not** PHI; staff click through to view the organized submission inside Jotform's HIPAA portal.

**Why Jotform over alternatives:**
- **FormDr** ($39/mo, healthcare-native) — cheaper but defaults to secure-link delivery without flexible PDF customization; would have been a fine alt
- **Cognito Forms** (~$99–129/mo) — best conditional-logic depth but overkill for a 10-option insurance gate
- **Microsoft Forms** (included with M365) — Microsoft's BAA covers it, but logic/branching is shallow and embedding into a Next.js site renders the Microsoft chrome
- **Hushmail Secure Forms** ($11–20/mo) — would bundle receiving inbox, but requires routing careteam@ through Hushmail (too much change for a 4-month bridge)
- **Paubox / encrypted email** — overkill, infrastructure switch

**Why Path A (not PHI-in-email):** Jotform's HIPAA mode hard-locks PHI out of notification emails by design. The "data shipped to email" pattern that was originally requested would have required turning HIPAA mode off — which voids the BAA for that form. Path A (login link → portal PDF view) keeps the entire chain under BAA and delivers the same "organized patient notes" via a custom PDF Editor layout, one click behind the email.

**Two-bucket insurance gate (Page 1):** Patient picks from 10 advertised plans + "my plan is not listed." Advertised plans flow through to the rest of the form. "Not listed" routes to a hidden verify page: *"Don't see your plan? Call (772) 569-3212 and we'll verify your coverage."* Three internal plans (Humana Military Tricare East, Oscar Direct, Centene Ambetter) are accepted at the desk on a case-by-case basis but **never appear on the form** — Medicaid (Sunshine/Simply) also off, effectively a decline since Florida Medicaid is managed care.

**Trade-offs / flags:** $99/mo (cancel when Yosi lands). Staff must sign into Jotform to view each submission — one extra click vs. inline email, accepted as the compliance cost. PDF Editor is GUI-only — branding (logo, colors, fonts) applied per Jotform's designer, not automatable. Yosi integration when ready will replace this entire flow; `for-patients.json` exposes `newPatientRegistration.formUrl` + `formId` as Decap-editable fields so the cutover is no-code (set both to empty → page falls back to "call to register" panel).

**HIPAA chain:** Patient → Jotform Gold (BAA) → TLS notification email → Exchange Online with M365 BAA → careteam@ shared mailbox. Patient consents via HIPAA acknowledgment checkbox linking to the **Privia HIPAA Privacy Notice** (`priviahealth.com/privacy-and-compliance/`) already in the site footer — avoids writing new privacy language for a Privia-affiliated practice.

---

## 2026-05-19 — Reviews: render our own carousel from build-time data (supersedes the embed plan)

**Decision:** Abandon the Featurable client-side **embed** and instead render VBP's reviews in our own on-brand scroll-snap carousel, fed by `reviews.json`, which is refreshed at build time by `scripts/fetch-marketing-content.ts`. Source priority: **Featurable widget API** (`/api/v1/widgets/{id}`, ~34 cached reviews, no API key) → **Google Places API** (fallback, 5-review cap, needs key) → committed snapshot.

**Why the embed was dropped:** Featurable's loader `<script>` URL is not publicly documented and wasn't discoverable (every guessed path 404'd; their own site bundles it), and the widget enforces a **client-side domain allowlist**. Rendering the data ourselves removes both problems, drops a third-party runtime script (better mobile PageSpeed), and gives full `vbam-` brand control. The Featurable **API** itself returns the full payload server-side with no key or domain gate, so it's an ideal build-time source.

**Honest attribution:** Each card is tagged "Vero Beach Pediatrics · Google" and the section says these are the sister practice's reviews — not VBAM's own (VBAM opens Sept 2 with none yet).

**Trade-offs / flags:** Reviews refresh per deploy, not live (acceptable — a 5.0/361 profile is stable; a scheduled rebuild can be added later). Featurable's `/api/v1/widgets/{id}` is undocumented and could change; the Google Places fallback + committed snapshot keep the section resilient. Widget ID defaults in-script but is overridable via `FEATURABLE_WIDGET_ID`. The carousel uses native CSS scroll-snap — no new dependency.

---

## 2026-05-19 — Reviews section: Featurable embed pulling Vero Beach Pediatrics' Google reviews

**Decision:** Populate the home "What patients say" section with a third-party **Featurable** widget that auto-pulls Google reviews for **Vero Beach Pediatrics** (the sister practice), rather than VBAM's own (VBAM has no reviews yet — opens Sept 2). Gated behind `reviewsSection.featurableWidgetId` in `home.json`; empty string falls back to the manual grid / "just getting started" empty state.

**Why:** VBP runs the "Widget for Google Reviews" (Richplugins) WordPress plugin — not portable to VBAM's static Next.js export. Featurable is a free, script-embed equivalent that works on static sites, has no 5-review cap (it caches on its own servers, unlike the raw Google Places API which returns max 5 and bars >30-day storage), and renders its own carousel. Pointing it at VBP's listing means each card is natively labeled as a Vero Beach Pediatrics review — honest attribution is built in.

**Honest-attribution guard:** Section copy was rewritten from "Reviews from real patients of the practice" to explicitly state these are **Vero Beach Pediatrics** reviews from the same family/team. Showing them as VBAM's own would be deceptive; framed as the sister practice's track record, it's truthful.

**Alternatives considered:** (A) Google Places API at build time into our own Swiper carousel — fully on-brand but capped at ~5 rotating reviews + API key plumbing; deferred. (B) Elfsight/Trustindex — paid tiers; Featurable's free tier suffices. (C) Leave empty until VBAM has its own reviews — rejected; loses the sister-practice social proof at launch.

**Trade-offs / flags:** Third-party client script (`featurable.com/assets/js/widget.js`, loaded `lazyOnload` to protect the PageSpeed ≥ 90 mobile gate — verify after go-live). External dependency + vendor account. Styling control is limited vs. `vbam-` tokens. Widget ID must be added to `home.json` before it renders.

---

## 2026-05-19 — Logo V4 hand-rebuilt as SVG; new `vbam-sun` token

**Decision:** Recreate the approved V4 logo mark directly as inline SVG (`SunSeaMark.tsx`) plus standalone `public/images/vbam-mark.svg` and `src/app/icon.svg`, rather than embedding a raster export. Added `--color-vbam-sun: #F9A826` to `globals.css`.

**Why:** The brand deliverable was provided only as a PDF (`233701 … V4`) — no SVG/EPS/PNG export, and no PDF-to-SVG tooling was available locally. The mark is simple line-art (sun, rays, two waves) that reproduces faithfully as hand-authored SVG, which stays crisp at every size, themes via props, and adds zero asset weight. The V4 sun is a flat amber distinct from both `sunrise` (#F9C784) and `coral` (#EE7752), so it needed its own token to honor the Brand Token Rule.

**Alternatives considered:** (1) Embed a PNG of the logo — rejected: blurry at retina/large sizes, heavier, not themeable. (2) Hardcode the sun hex in the component — rejected: violates Brand Token Rule. (3) Wait for the designer's vector files — viable for a pixel-perfect lockup, but blocks the requested update; the hand-built mark is faithful to the V4 geometry.

**Follow-ups / flags:**
- Visual fidelity should be eyeballed on the live deploy; if the designer later provides official vector files, swap them in (the token + component structure make this a drop-in).
- The full **wordmark lockup** ("Vero Beach Adult Medicine" + tagline) remains live HTML text (Fraunces/Cormorant/Archivo) in Header/Footer — not converted to a single SVG, since text-to-path can't be hand-traced reliably. A single-file logo lockup still needs the designer's vector.
- `docs/design-system.html` / `docs/screens.html` should be refreshed to show the V4 mark (Design Memory Rule) — not done in this change.

---

## 2026-05-11 — Dr. Stewart positioning: employee, not founder

**Decision:** All copy must describe Dr. Stewart as a key physician and important member of the practice — not as founder or owner. The practice is structured to grow beyond any single doctor; additional physicians will be hired over time.

**Why:** Accurate. She did not found the practice and the practice will extend beyond her. Framing her as founder misrepresents the business and creates messaging problems when new doctors join.

**Alternatives considered:** "Founded by Dr. Stewart" language (AI-generated in mockup — rejected). "Dr. Stewart leads the practice" framing is acceptable as long as it doesn't imply sole-founder status.

**Content flag:** The mockup bio block reads "Dr. Stewart founded VBAM to practice medicine the way she always wished she could…" — this must be rewritten before implementation.

---

## 2026-05-11 — Multi-doctor layout: scrollable homepage section + individual profile pages

**Decision:** Homepage "Meet the Doctors" section uses a horizontal scroll (carousel) to show all three physicians — Dr. D'Elia, Dr. Patricia Stewart, Dr. Wije. Each doctor also gets their own individual profile page (pattern mirrors VBP's /delia/ page).

**Why:** Practice has three physicians at launch, not just Dr. Stewart. Scroll pattern keeps the homepage layout intact (Direction B structure) while accommodating growth. Individual pages give each doctor SEO presence and a dedicated canonical URL.

**Nav impact:** "Dr. Stewart" nav item becomes "Our Doctors" (or equivalent) linking to the multi-doctor section or a doctors index page.

**Alternatives considered:** Single-doctor homepage with others on an inner page (rejected — undersells the practice depth at launch).

---

## 2026-05-11 — Homepage content direction brief (8-section flow)

**Decision:** The following directional copy maps to Direction B's layout structure. Not final copy — intended to guide screens.html with intentional content instead of placeholder text. Structure must not change.

**Section mapping (Direction B layout → content brief):**

| Section | Content direction |
|---|---|
| Hero | Headline: "Primary care, reimagined for Vero Beach" / "Modern care. Coastal calm." / "A more thoughtful approach to adult medicine" — Subhead: "Now welcoming patients with Dr. Patricia Stewart…" — CTA: "Book an Appointment" / "Become a Patient" |
| Trust bar | "Trusted by the Vero Beach community" + "From the families who know and trust VBP" + 3 patient testimonials |
| VBP sibling / Intro | "Care that feels personal." — rooted in VBP, next chapter for adults who value thoughtful personalized care |
| Dr. Stewart | "Meet Dr. Patricia Stewart" — patient-first, long-term relationships, unhurried. Use Amy's approved bio. CTA: "Learn More" / "Schedule Your First Visit" |
| Three quiet promises → Care philosophy | "Care, designed differently." — 4 icon-based points: longer visits, thoughtful conversations, prevention focus, care around your life |
| Services grid | "Comprehensive Adult Care" — 6 services: Preventative Care & Physicals, Chronic Condition Management, Women's & Men's Health, Same-Day Sick Visits, Ongoing Wellness & Lifestyle, (6th TBD) |
| Same family / Same coastline | "A natural next step." — families who trusted VBP, seamless transition to adult care |
| CTA strip | "Your care should feel this good." — "Book an Appointment" + "Contact Us" |

**Design notes from brief:** Fully incorporate Sun & Sea color system (not just logo). Gradients and coastal tones used with intention. Whitespace-driven. Boutique hospitality feel, not traditional medical. Mirror VBP structure but more elevated, calm, refined.

**Why:** Enough direction to build screens.html with real content instead of lorem ipsum. Stakeholder-approved structure + tone.

---

## 2026-05-11 — Homepage direction: Direction B confirmed

**Decision:** Direction B (the "Quiet care, quietly confident." layout) is the approved homepage direction. Foam/Sand backgrounds throughout, split hero with coastal image right, orange CTA, trust ticker bar, VBP sibling section, Dr. Stewart section, Three Promises, Services grid, Same Family / Same Coastline section, Atlantic footer.

**Why:** Selected after review of all three directions by the Brewer International project team. Direction B best matches the boutique coastal brand tone — warm, not clinical. Design B also confirmed as the winner.

**Alternatives considered:** Other directions reviewed and passed on. Pre-roll looping video header is a post-launch enhancement (modeled on the VBP approach) — not in scope for launch.

**Content note:** Some AI-generated placeholder copy made it into the mockup and must be audited before implementation. The Dr. Stewart bio is the known instance.

---

## 2026-05-11 — Sebastian Inlet regional landing pages: decision deferred to post-launch

**Decision:** The existing vbadultmedicine.com site has three regional landing pages (Sebastian, Fort Pierce, Vero) served geographically — an SEO play built by the original agency to signal local relevance to surrounding communities. We are not replicating this pattern in the new site at launch.

**Why:** Sebastian Inlet is in Sebastian, not Vero Beach — the geographic framing is inaccurate and could undermine the Vero-first brand identity we're building. The strategy decision (keep regional pages, consolidate around Vero, or rework) requires deliberate input from client and SEO review, not a rushed call before launch.

**Post-launch action needed:** Evaluate the regional pages' traffic contribution, decide on consolidation vs. rework, then implement a redirects strategy in `app/public/_redirects`.

---

## 2026-05-05 — Design workflow: Claude Design before implementation

**Decision:** Use Claude Design (claude.ai) to generate and approve homepage direction before any Next.js components are built. Approved output becomes the source of truth for screens.html and design-system.html.

**Why:** Claude Design produces production-quality visual mockups with correct font rendering and gradient fidelity. Building screens.html from approved Claude Design output ensures implementation matches what stakeholders approved.

**Alternatives considered:** Building HTML mockups directly in browser companion (done as exploration, but quality insufficient for stakeholder approval). Figma (available but Claude Design faster for this scope).

---

## 2026-05-05 — Background color rule: Foam/Sand dominant, Atlantic never a hero fill

**Decision:** Foam (#F5F1E8) and Sand (#E8DCC8) are the dominant page backgrounds. Atlantic (#0A3D4A) is reserved for body text, nav links, footer, and CTA buttons only — never used as a full hero or section background fill.

**Why:** Brand presentation explicitly calls for "warm, not clinical" and "bright, not loud." Dark Atlantic backgrounds read as clinical/hospital. The presentation itself uses Foam as its own background throughout. Stakeholder feedback during mockup review confirmed darker directions were off-brand.

**Alternatives considered:** Atlantic-led hero (Direction B in mockup session — rejected as off-brand).

---

## 2026-05-05 — Tech stack selection

**Decision:** Next.js 15 static export on Cloudflare Pages, Tailwind CSS 4, TypeScript strict, pnpm, Web3Forms.

**Why:** Identical to brewer-international — proven stack, zero hosting cost on CF Pages free tier, fast build, no server required for contact form.

**Alternatives considered:** WordPress (rejected — no developer control, slow, requires hosting), Astro (rejected — team preference for Next.js continuity).

---

## 2026-05-05 — Logo concept: Sun & Sea (Concept 01) recommended for web

**Decision:** Sun & Sea (Concept 01 from brand presentation) is the recommended mark for the website hero and nav. Client has not locked a concept yet — implementation will use a faithful SVG approximation until the final mark is delivered.

**Why:** Brand presentation explicitly notes Sun & Sea "photographs beautifully on a website hero." The full sun + 3 waves composition carries the most narrative weight and works at web scale. Daybreak (Concept 02) is better for favicon/monogram use.

**Alternatives considered:** Daybreak (too minimal for hero), Coastline Disc (better as standalone social avatar), Inlet Block (most professional but designed for print/signage).

---

## 2026-05-05 — Typography: Fraunces + Cormorant Garamond + Archivo + Inter

**Decision:** Fraunces for display headings, Cormorant Garamond italic for editorial/name moments, Archivo for all UI labels/nav/CTAs, Inter for body text.

**Why:** Directly specified in brand presentation (page 03). "A refined serif (Fraunces or Cormorant) carries the practice name with quiet authority. A modern sans (Archivo) handles the architectural moments."

**Alternatives considered:** Playfair Display (used in early mockups before presentation was reviewed — replaced).
