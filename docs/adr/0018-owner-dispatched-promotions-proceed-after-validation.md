# ADR 0018 — Owner-dispatched promotions proceed after validation

**Status:** Accepted · 2026-12-04
**Related:** [0010](0010-production-updates-use-an-approved-github-app-token.md), [0017](0017-owner-can-push-directly-to-main.md)

## Context

The `Production` GitHub environment requires a manual review by `varun-b-nagaraj` after the
promotion workflow validates staging. The owner wants tools authenticated as that GitHub user
to start a promotion that proceeds automatically once validation passes. GitHub sees those tools
as the owner account, not as separate Codex, Claude, or Copilot reviewers.

## Decision

The `Production` environment no longer requires a reviewer, but stays restricted to the `main`
branch with administrator bypass disabled. `.github/workflows/promote-to-production.yml` requires
both the original actor and any rerun actor to be `varun-b-nagaraj` before validation and before
the production job. The explicit dispatch, exact current `main` SHA, tests, staging and production
readiness checks, fast-forward-only push, production verification, and dedicated GitHub App token
remain. The repository `GITHUB_TOKEN` remains read-only.

## Consequences

- A promotion dispatched by the owner account proceeds without a second manual click after its
  validation passes. Tools using that same account are treated identically by GitHub.
- A different actor cannot dispatch a successful promotion or rerun the owner’s promotion job.
- Anyone with access to the owner’s GitHub credentials can start a production promotion. The
  workflow cannot distinguish a human owner from an agent using those credentials.

## Alternatives considered

- **Keep the required reviewer and use a second owner token to approve it automatically.**
  Rejected because it duplicates the owner credential in another secret and adds an approval
  action with no separate reviewer.
- **Allow GitHub Actions or other users as environment reviewers.** Rejected because that would
  broaden the actors permitted to release production.
- **Promote automatically on every `main` push.** Rejected because the explicit dispatch and
  exact-SHA check keep staging releases separate from production releases.
