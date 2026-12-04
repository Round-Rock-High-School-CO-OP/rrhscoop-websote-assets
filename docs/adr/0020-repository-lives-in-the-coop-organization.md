# ADR 0020 — The repository lives in the CO-OP organization with the same guardrails

**Status:** Accepted · 2026-12-04
**Related:** [0004](0004-one-vercel-project-with-public-previews.md), [0018](0018-owner-dispatched-promotions-proceed-after-validation.md), [0019](0019-owner-direct-pushes-do-not-permit-main-rewrites.md)

## Context

The repository moved from `varun-b-nagaraj/rrhscoop-assets` to
`Round-Rock-High-School-CO-OP/rrhscoop-websote-assets`. The rulesets, the `Production`
environment and its secrets came across, but every ruleset lost its bypass actors. The
promotion App was owned by the personal account and installed only there, and the workflow
named the old repository when minting its token. Vercel stayed linked to the old repository path.

## Decision

Keep the governance of ADRs 0018 and 0019 unchanged after the move:

- `varun-b-nagaraj` (user ID 144623629) stays the only Always bypass on `Main — Staging Protection`
  and the only actor allowed to dispatch a promotion. CODEOWNERS is unchanged.
- The RRHS Production Promoter App (ID 5809300) is transferred to the organization, installed only
  on this repository, and restored as the only bypass on `Production — app-only updates`.
- The workflow derives the token's repository from `github.event.repository.name`, so a rename
  cannot silently break promotion again.
- The Vercel project is relinked to the organization repository, keeping `production` as its
  production branch.

## Consequences

- Moving the repository does not grant org admins or other members any bypass.
- Transferring the App keeps its ID and private key, so the `Production` environment secrets
  stay valid.
- Until the App is installed on the organization, promotion cannot update `production`.

## Alternatives considered

- **Use the Organization admin role as the bypass.** Rejected: any future org admin would inherit
  it, which the handoff guide already rules out.
- **Create a new org-owned App.** Works, but needs new secrets and a new bypass entry; transferring
  the existing App changes less.
- **Keep the hard-coded repository name.** Rejected: it broke on this rename.
