# ADR 0013 — Regular ordering is allowed in every period

**Status:** Accepted · 2026-12-01

## Context

The storefront previously limited regular ordering to Period 3 on A Days and Period 7 on B Days.
The school expects classroom and in-store ordering to remain available across all periods.

## Decision

Set `RRHS_ORDERING_PERIOD_MATRIX` in `check-out-page/rrhscoop-checkout.js` to every period:
`A: [1, 2, 3, 4]` and `B: [5, 6, 7, 8]`. Existing bell-window timing still determines whether
an individual period is open.

## Consequences

- Students and staff can place regular orders during every A-Day and B-Day period while that
  period's bell-window is active.
- Holidays, no-school days, close-before-bell limits, and cart-specific delivery restrictions
  continue to apply.
- The same matrix can be changed in code if a future release needs to restrict periods again.

## Alternatives considered

- **Keep only Period 3 and Period 7 open.** Rejected because it does not allow regular ordering
  across all periods.
- **Allow orders outside bell windows.** Rejected because ordering must remain tied to active
  class periods and existing close limits.
