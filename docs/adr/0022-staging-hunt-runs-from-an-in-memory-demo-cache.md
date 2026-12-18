# ADR 0022 — The staging hunt runs from an in-memory demo cache

**Status:** Accepted · 2026-12-18
**Related:** [0015](0015-dragon-promotion-runs-only-on-staging.md), [0016](0016-mrs-worswick-tag-makes-dragon-preview-manual.md), [0021](0021-passwords-and-secrets-stay-out-of-the-repository.md)

## Context

The owner is recording a video of the dragon hunt for SBE and wants all twenty dragons available
on the live store address. The real hunt stores claims in Neon, and that Neon account is over its
plan quota, so the staging API reports the hunt as unavailable and hides every dragon. The video
needs the hunt to look and behave as it would for a student, without real coupons or email.

## Decision

1. `easter-hunt/config.js` has a code switch, `stagingDemo`. While it is `true`, the hunt API in
   `api/v1/easter-hunt.js` answers availability and claims from the in-memory simulator in
   `easter-hunt/service.js` instead of Neon, with all twenty dragons open.
2. `demoMode` in `easter-hunt/rules.js` allows this only on the staging deployment. Production stays
   disabled under ADR 0015, and local tools and other Preview branches keep the real backend.
3. Demo claims create no Ecwid coupon and send no email. The claim screen shows the same wording as
   a delivered reward, because the demo exists to show the student experience.
4. A `demo-reset` action, behind the staging sign-in, frees every dragon between takes.

## Consequences

- Staging works without the hunt database. Real claims resume only after `stagingDemo` is set to
  `false` and the Neon quota is restored.
- Claims live in one Vercel instance's memory. A cold start, a new deployment or a request served by
  a second instance can show every dragon as unfound again. That is acceptable for a recording.
- Anyone signed in to staging sees a reward screen that says a code is on its way, though none is
  sent. Staging stays behind the shared password for that reason.

## Alternatives considered

- **Run the demo on production for everyone.** Rejected by the owner: real shoppers would win
  rewards that do not exist, and ADR 0015 keeps the promotion off production.
- **Upgrade the Neon plan and use the real hunt.** Not chosen for the video: it would create real
  coupons and emails for test claims.
- **Record against the local preview server.** Rejected: it serves only the iframe pages, not the
  real storefront, and the owner wants the live address on camera.
