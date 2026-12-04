# ADR 0016 — The Mrs Worswick tag makes the dragon preview manual

**Status:** Accepted · 2026-12-04
**Related:** [0015](0015-dragon-promotion-runs-only-on-staging.md)

## Context

The dragon hunt automatically opens a full-screen magnifying glass tour on a first visit and
again after a reload. That interrupts a person using a tagged link to view any store page.

## Decision

When any page URL includes `?=mrs-worswick` (or the same empty-key query parameter alongside
other parameters), `easter-hunt/experience.js` suppresses the automatic tour on every load.
The dragon button in the header opens the tour on click. The tag does not change the hunt's
deployment gate, availability, or claim rules.

## Consequences

- Tagged pages can be opened and reloaded without an automatic full-screen preview.
- The header dragon button still lets a visitor start that preview.
- Production remains disabled under ADR 0015, including when the tag is present.

## Alternatives considered

- **Store the opt-out in the tab.** Rejected because it would affect untagged pages too.
- **Limit the tag to the Chick-fil-A page.** Rejected because the owner wants it to work on
  any URL.
