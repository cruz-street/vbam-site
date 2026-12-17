# UTM tagging: links we control

Convention (matches the existing VBP/VBAM cross-links): `utm_source` = where the link lives,
`utm_medium` = `website` | `email` | `sms` | `referral`, `utm_campaign` = what it is for,
`utm_content` = placement. Lowercase, hyphens, no patient data, ever.

## In this repo

| Link | Where | Tagged now |
|---|---|---|
| Yosi booking page (BOOK_ONLINE) | home hero, /contact/ "open in a new tab", BookOnlineButton on new-patients and primary-care | Yes, in `lib/contact.ts`: `utm_source=verobeachadultmedicine&utm_medium=website&utm_campaign=book-online`. `book_online_click` matches on this same constant, so tracking is unchanged. Confirm with Yosi that the extra parameters do not affect booking. |
| Yosi scheduler widget on /contact/ | embedded script, widget id only | N/A (no URL) |
| Jotform registration | /for-patients/new-patient-registration/ | No change. Yosi registration was reverted 12/17; do not tag Yosi registration URLs (VBP left them untouched on purpose). |
| VBP cross-links | Header, Footer, for-patients.json | Already tagged (`peds-crosslink`). |
| `sms:` links | Footer, contact.json, virtual-care.json | Cannot carry UTMs (no URL). Counted by GTM `Click - sms link`. |
| `mailto:` | privacy policy, registration PDF fallback | Cannot carry UTMs. |

## Outside this repo (apply in the tool, nobody has done it yet)

Use these exact strings when a link points at verobeachadultmedicine.com:

- Email (Outlook signatures, Mailchimp): `?utm_source=email&utm_medium=email&utm_campaign=<campaign-name>&utm_content=<signature|newsletter-name>`
- SMS and reminders (Klara or Yosi message templates that link to the site): `?utm_source=sms&utm_medium=sms&utm_campaign=<template-name>`
- Google Business Profile website and appointment links: `?utm_source=google&utm_medium=organic&utm_campaign=gbp&utm_content=<website|appointment>`
