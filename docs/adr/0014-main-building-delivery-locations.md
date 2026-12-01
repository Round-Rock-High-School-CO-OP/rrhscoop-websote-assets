# ADR 0014 — Limit delivery locations to the main building

**Status:** Accepted · 2026-12-01

## Context

The delivery dropdown exposed rooms and special destinations outside the main building. Orders
should be deliverable only to rooms in the 1100, 1300, 1400, 1500, 2300, 2400, and 2500 areas,
the Gym, or the Main Office.

## Decision

Filter scheduled rooms for both regular and student ordering to the approved four-digit prefixes.
Limit special delivery choices to the Gym and Main Office; disable the Alpha Office choices and
remove other special destinations from the dropdown.

## Consequences

- Scheduled rooms from the approved areas remain available when present in the room schedule.
- The Gym and Main Office remain selectable even though they are not numbered schedule rooms.
- Other building areas and special destinations cannot be selected for delivery.
- Ordering period and bell-window rules from ADR 0013 remain unchanged.

## Alternatives considered

- **Keep the existing room and special-location lists.** Rejected because they include delivery
  destinations outside the requested main-building locations.
- **Limit ordering to only the Gym and Main Office.** Rejected because the request also includes
  scheduled rooms in the seven numbered areas.
