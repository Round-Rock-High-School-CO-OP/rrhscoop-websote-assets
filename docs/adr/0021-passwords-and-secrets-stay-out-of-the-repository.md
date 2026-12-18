# ADR 0021 — Passwords and secrets stay out of the repository

**Status:** Accepted · 2026-12-18
**Related:** [0011](0011-staging-mirrors-production-behind-one-shared-password.md), [0012](0012-vercel-variables-match-and-behaviour-lives-in-code.md), [0020](0020-repository-lives-in-the-coop-organization.md)

## Context

The owner asked for the shared password to be recorded as a decision. The repository is pushed
to the CO-OP organization, where every member and any future developer can read its history,
and a value committed once stays in that history after it is deleted.

The hunt variables and the staging password are marked Sensitive in Vercel. `vercel env pull`
therefore writes `[SENSITIVE]` placeholders into `.env`, overwriting any real local copy, and
local tools such as `tools/hunt-db.cjs` then fail with "RRHS_HUNT_PROMO_ID is required".

## Decision

1. No password, key, token or connection string is written into source, ADRs, docs, commit
   messages or agent memory. ADRs and docs name the variable that holds a secret, never its value.
2. Shared passwords (the staging password and the hunt dashboard password) are handed over
   directly by the owner, outside the repository.
3. Vercel variables that hold secrets stay marked Sensitive. A developer who needs real values
   locally keeps them in a gitignored env file that `vercel env pull` does not overwrite, and passes
   only the needed keys to a tool, for example `node --env-file=<file> tools/hunt-db.cjs status`.
4. A secret that reaches a commit is rotated, not just deleted. `npm run check:secrets` stays
   part of the release checks.

## Consequences

- A reader learns which variable holds each secret and how to obtain it, but never the secret.
- `vercel env pull` alone does not give a working local hunt setup; the owner supplies the values.
- Changing a shared password needs no code change: update the Vercel variable for Production and
  Preview together (ADR 0012) and tell the people who use it.

## Alternatives considered

- **Record the password in this ADR.** Rejected: anyone with read access to the repository,
  now or later, would have it, and removing it would not take it out of git history.
- **Unmark the Vercel variables as Sensitive so `vercel env pull` returns real values.** Rejected:
  it widens who can read them through the Vercel dashboard and API to fix a local convenience.
- **Commit an encrypted secrets file.** Rejected for now: it adds a key to manage and share,
  which moves the same hand-over problem rather than removing it.
