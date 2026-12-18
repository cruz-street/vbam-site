# registration_start: definition change

Event name is unchanged (`registration_start`, `practice=vbam`), so GA4 reports and the Google Ads/GTM tags stay continuous.

- Before the ship date: fired only when the browser window blurred with the Jotform iframe focused. That misses taps on iOS Safari and any start that does not trigger blur, so starts were undercounted (submits were about 76% of starts, and some channels had nearly as many submits as starts).
- From the ship date (fill in when PR 82 deploys): fires once per page view on the first of (1) iframe focus via blur, (2) a one-second document.activeElement check, (3) Jotform's `scrollIntoView` message when the person moves to the next form page.
- Expect registration_start to rise on the ship date with no change in real behavior. Do not compare start rate before and after that date; compare registration_submit instead.
- No GTM change was needed: the existing `registration_start` trigger and GA4 tag are reused.
