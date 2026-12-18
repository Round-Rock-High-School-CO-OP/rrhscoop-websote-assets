# ADR index

Every decision in this repo, oldest first. These files *are* the record. **Every decision gets an
ADR, in the same commit as the change** ([ADR 0000](0000-every-decision-gets-an-adr.md)).

## Conventions

- **Files are `NNNN-short-slug.md`.** Numbers are never reused. A gap means that number was never
  written, not that a decision was deleted; list any gap below.
- **Line 1 is `# ADR NNNN — Title`. Line 3 is `**Status:** …`**, one of `Accepted`, `Proposed` or
  `Superseded by NNNN`, followed by ` · YYYY-MM-DD`. The check reads this line, so keep the
  format exact.
- **Sections:** `## Context`, `## Decision`, `## Consequences`, and `## Alternatives considered`
  whenever anything else was weighed. What else was considered, and why it lost, is the point.
- **To change a decision, supersede it.** Write a new ADR and set the old one's status to
  `Superseded by NNNN`. The old file stays.
- **Name real files in backticks.** An Accepted ADR that names a repo file in backticks (for
  example `index.js`) fails the check if that file is gone, so a deleted feature cannot leave a
  decision describing it.
- `ops/scripts/adr-index-check.sh` checks all of this. `npm test` runs it.

## Gaps — never written

None.

## All decisions

| # | Decision | Status |
|---|---|---|
| 0000 | [Every decision gets an ADR](0000-every-decision-gets-an-adr.md) | Accepted |
| 0001 | [Staging is a per-tab mode on the live store, started from a domain we control](0001-staging-is-a-per-tab-mode-on-the-live-store.md) | Accepted |
| 0002 | [Staging tabs load staging scripts and call production APIs](0002-staging-tabs-load-staging-scripts-and-call-production-apis.md) | Superseded by 0008 |
| 0003 | [`main` is staging; a workflow promotes it to the `production` branch](0003-main-is-staging-and-a-workflow-promotes-to-production.md) | Superseded by 0009 |
| 0004 | [One Vercel project, with the staging domain on `main` and previews public](0004-one-vercel-project-with-public-previews.md) | Accepted |
| 0005 | [Staging tabs keep a visible flag in the storefront header](0005-staging-tabs-keep-a-visible-header-flag.md) | Accepted |
| 0006 | [The hunt discovery uses a dragon pop without an expanding ring](0006-hunt-discovery-uses-a-dragon-pop-without-a-ring.md) | Accepted |
| 0007 | [The dragon hunt runs as an automatic staging-only preview](0007-dragon-hunt-runs-as-an-automatic-staging-only-preview.md) | Superseded by 0008 |
| 0008 | [Staging runs its own assets and APIs with real integrations](0008-staging-runs-its-own-assets-apis-and-real-integrations.md) | Superseded by 0011 |
| 0009 | [Two-level branch and release governance](0009-two-level-branch-and-release-governance.md) | Superseded by 0010 |
| 0010 | [Production updates use an approved GitHub App token](0010-production-updates-use-an-approved-github-app-token.md) | Superseded by 0018 |
| 0011 | [Staging mirrors production behind one shared password](0011-staging-mirrors-production-behind-one-shared-password.md) | Superseded by 0012 |
| 0012 | [Vercel variables match in every environment; behaviour lives in code](0012-vercel-variables-match-and-behaviour-lives-in-code.md) | Superseded by 0015 |
| 0013 | [Regular ordering is allowed in every period](0013-all-periods-can-place-orders.md) | Accepted |
| 0014 | [Limit delivery locations to the main building](0014-main-building-delivery-locations.md) | Accepted |
| 0015 | [The dragon promotion runs only on staging](0015-dragon-promotion-runs-only-on-staging.md) | Accepted |
| 0016 | [The Mrs Worswick tag makes the dragon preview manual](0016-mrs-worswick-tag-makes-dragon-preview-manual.md) | Accepted |
| 0017 | [The owner can push directly to main](0017-owner-can-push-directly-to-main.md) | Superseded by 0019 |
| 0018 | [Owner-dispatched promotions proceed after validation](0018-owner-dispatched-promotions-proceed-after-validation.md) | Accepted |
| 0019 | [Owner direct pushes do not permit main rewrites](0019-owner-direct-pushes-do-not-permit-main-rewrites.md) | Accepted |
| 0020 | [The repository lives in the CO-OP organization with the same guardrails](0020-repository-lives-in-the-coop-organization.md) | Accepted |
| 0021 | [Passwords and secrets stay out of the repository](0021-passwords-and-secrets-stay-out-of-the-repository.md) | Accepted |
| 0022 | [The staging hunt runs from an in-memory demo cache](0022-staging-hunt-runs-from-an-in-memory-demo-cache.md) | Accepted |
