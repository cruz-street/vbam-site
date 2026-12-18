# Yosi Registration Switchover Plan

**Goal:** Replace the Jotform new-patient registration embed with a button to Yosi's hosted form, and add a post-submission thank-you page that counts completed registrations the way the Jotform flow did (count only, no PHI).

**Authorised:** Jesse Cruz, 2026-12-14 (requested by Alex Robbins).

## Facts
- Yosi's web form cannot be iframed. It must open as a link in a new tab.
- VBAM Yosi link: `https://webapp.yosicare.com/?pid=365503`.
- Yosi will redirect patients to our thank-you page after submission (address sent to Yosi).
- Jotform tracking was count only: `registration_start` and `registration_submit` dataLayer events `{practice:'vbam', form_id}`. GTM `GTM-WRKLM7XK`, GA4 `G-TC69FM6KEW`.
- Yosi may append parameters to the redirect that we cannot see.

## Layouts (screens.html rule)
No new layout. The thank-you page reuses `PageHero` plus the same foam content section and call/text card styling already used on `/for-patients/new-patient-registration/`. The registration page keeps its existing white card, now holding a centred heading, body and the primary button instead of the iframe.

## Tasks
1. `content/for-patients.json`: `formUrl` becomes the Yosi link, `formId` becomes `yosi-365503`; add `button` copy and `thankYou` copy block. Both stay Decap-editable (relabelled in `public/admin/config.yml`).
2. `components/for-patients/YosiRegistrationButton.tsx` (client): anchor, `target=_blank`, `rel="noopener noreferrer"`, pushes `registration_start` on click. No params appended to the href.
3. `components/for-patients/RegistrationThankYouTracking.tsx` (client): on mount, if sessionStorage flag unset, push ONE `registration_submit`, set flag, then `history.replaceState` to the clean path. Never reads `location.search` or `location.hash`.
4. `app/for-patients/new-patient-registration/thank-you/page.tsx`: `robots: noindex,nofollow`, canonical to itself, not in `sitemap.ts`, not in nav.
5. Registration page: remove `JotformEmbed` use, swap in button, reword the HIPAA claim (no Yosi security claims).
6. Leave `JotformEmbed.tsx` (careers still uses it). Strip nothing from `click-attribution.ts`; UTMs are still captured for GA4.
7. Docs: CHANGELOG, site-decisions, attribution.md.
8. Verify: lint, `tsc --noEmit`, `pnpm build`, check `out/` for thank-you route, noindex, absence from sitemap, grep for leftover registration-flow Jotform references.

## Known limits
- Cross-site hop: attribution to the Yosi step depends on a GA4 referral exclusion for `webapp.yosicare.com`, set in GA4 admin by Alex or Jesse.
- Event only verified by build output and code review, not in a live browser against Yosi.

## Round 2 (2026-12-14)
1. Thank-you contact copy: remove the "keep medical details out of texts" line (texting runs through Yosi's secure messaging, per Alex). Call and text are one number (`CONTACT_PHASE` is post-port), so show Call and Text buttons with icons and print the number once.
2. Social strip at the bottom of the thank-you page: 4 static self-hosted square images (from approved Final social graphics, no people or patients) under `public/images/social/`, content in `content/social-strip.json`, linking to the practice's own Facebook page, plus Facebook and Instagram links. No embeds, scripts or pixels. Layout added to `docs/screens.html` first.
3. Sweep for leftover Jotform or old registration wording (results in the round 2 report and decision entry).
4. Report only: `SocialFeedSection` and `FacebookUpdates` third-party behaviour.
