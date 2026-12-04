# ADR 0019 — Owner direct pushes do not permit main rewrites

**Status:** Accepted · 2026-12-04
**Related:** [0017](0017-owner-can-push-directly-to-main.md), [0018](0018-owner-dispatched-promotions-proceed-after-validation.md)

## Context

ADR 0017 gave `varun-b-nagaraj` an Always bypass in the `Main — Staging Protection` ruleset.
GitHub applies a bypass to every rule in that ruleset, including its deletion and force-push
rules. The owner only requested direct fast-forward pushes without PR checks.

## Decision

Keep the owner-specific bypass for PR and status checks, and add a separate active
`Main — no rewrites` ruleset targeting `refs/heads/main`. It blocks deletion and non-fast-forward
updates and requires linear history, with no bypass actors. The same protections in the first
ruleset are redundant for other writers but do not weaken either rule.

## Consequences

- The owner can push a new commit straight to `main` without a PR or required status check.
- Neither the owner nor another actor can delete, force-push, or merge a non-linear commit into
  `main` through a ruleset bypass.
- The production rulesets remain separate and unchanged.

## Alternatives considered

- **Remove rewrite rules from the first ruleset.** Unnecessary because the second ruleset
  enforces them for every actor; retaining them also avoids another edit to the live ruleset.
- **Rely on a workflow or local hook to refuse force pushes.** Rejected because GitHub must
  enforce the boundary independently of a local checkout.
