# ADR 0015 — The dragon promotion runs only on staging

**Status:** Accepted · 2026-12-04
**Related:** [0012](0012-vercel-variables-match-and-behaviour-lives-in-code.md)

## Context

ADR 0012 put the hunt switch in shared code and set it to `true`. Promoting `main` then enabled
the promotion on production as well. The owner wants this promotion confined to staging.
Production currently reports the promotion as expired, but its API still exposes promotion state
and a future date change could make claims available again.

## Decision

`easter-hunt/rules.js` enables the promotion only when the code switch is on and the deployment
is staging or local development. The API uses that same decision for availability and claims.
Production and other Preview branches are disabled regardless of the dates in
`easter-hunt/config.js`. Vercel variable parity from ADR 0012 remains in force.

## Consequences

- Production availability returns `disabled` and production claims are refused.
- The staging promotion remains available behind staging access, subject to its configured dates.
- A future production launch needs a new decision and code change.

## Alternatives considered

- **Turn off the shared config switch.** This would disable staging too.
- **Use different Vercel variables per environment.** This would break the parity rule and make
  promotion behavior depend on settings outside the release commit.
