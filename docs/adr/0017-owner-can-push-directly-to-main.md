# ADR 0017 — The owner can push directly to main

**Status:** Superseded by 0019 · 2026-12-04
**Related:** [0010](0010-production-updates-use-an-approved-github-app-token.md)

## Context

The `Main — Staging Protection` ruleset requires pull requests and the `checks` status before
updates to `main`. Its existing administrator-role bypass works only within pull requests. The
owner wants direct pushes from `varun-b-nagaraj`, including tools authenticated as that user,
without waiting for PR checks.

## Decision

The `Main — Staging Protection` ruleset grants an Always bypass to the specific GitHub user
`varun-b-nagaraj` (user ID 144623629) and removes the administrator-role PR-only bypass.
The existing PR, status-check, deletion, force-push, and linear-history rules remain active
for everyone else. The bypass does not apply to `production`.

## Consequences

- An owner-authenticated fast-forward push to `main` can deploy staging without a PR or GitHub
  status check. The owner still runs relevant local checks before committing.
- Other writers continue through PR checks. A future administrator does not inherit the owner
  bypass merely from their repository role.
- This is a GitHub ruleset change, not a repository file setting. Its actor and mode should be
  checked in GitHub after any ruleset edit.

## Alternatives considered

- **Remove the PR and status rules entirely.** Rejected because that would also remove checks
  for other contributors.
- **Bypass for all administrators.** Rejected because a future administrator would gain direct
  push access without an explicit decision.
