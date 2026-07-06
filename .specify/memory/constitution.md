<!--
Sync Impact Report
- Version change: [TEMPLATE] → 1.0.0
- Modified principles: n/a (initial ratification)
- Added sections: Core Principles (I. Clean Code, II. Test-First for Core Logic, III. Simplicity),
  Additional Constraints, Development Workflow, Governance
- Removed sections: none
- Templates requiring updates:
  ✅ .specify/templates/plan-template.md (Constitution Check section is generic/gate-based; compatible as-is)
  ✅ .specify/templates/spec-template.md (no principle-specific references; compatible as-is)
  ✅ .specify/templates/tasks-template.md (testing-task category already present; compatible as-is)
  ✅ .specify/templates/commands/*.md (no agent-specific or outdated references found)
- Follow-up TODOs: none
-->

# my-first-sdd Constitution

## Core Principles

### I. Clean Code
Code MUST be readable and self-explanatory: clear names, small functions, single
responsibility, no duplication. Prefer straightforward control flow over clever
tricks. Comments explain *why*, not *what*. Rationale: most time is spent reading
code, not writing it; clarity now prevents bugs and slows entropy later.

### II. Test-First for Core Logic
Every unit of core/business logic MUST have automated tests covering its main
behavior before it is considered done. Every bug fix MUST include a regression
test that fails before the fix and passes after. Trivial glue code (e.g. simple
pass-through wiring) is exempt. Rationale: tests on the logic that matters catch
regressions early and serve as executable documentation, without demanding
exhaustive coverage of incidental code.

### III. Simplicity (Keep It Simple)
Build the simplest solution that satisfies the current, known requirement.
Do not add abstractions, configuration, or infrastructure for hypothetical future
needs (YAGNI). If a simpler approach achieves the same outcome, use it. Rationale:
simple systems are easier to understand, test, debug, and change; complexity must
earn its place, not be assumed.

## Additional Constraints

No additional technology, compliance, or performance constraints are mandated
beyond the Core Principles above. Any project-specific constraint adopted later
MUST be added here via the amendment process in Governance.

## Development Workflow

Changes MUST be reviewed against the three Core Principles before merge: is the
code clean, is the core logic tested, and is the solution as simple as it can be.
Automated tests MUST pass before a change is merged. Reviewers MAY request
simplification or added tests as a condition of approval.

## Governance

This constitution supersedes ad-hoc conventions. Amendments are proposed by
editing this file with a clear rationale, and take effect once merged.
Versioning follows semantic versioning: MAJOR for incompatible principle
removals/redefinitions, MINOR for new or materially expanded principles/sections,
PATCH for clarifications and wording fixes. All PRs and reviews MUST verify
compliance with the Core Principles; unjustified complexity or untested core
logic MUST be addressed before merge, not deferred.

**Version**: 1.0.0 | **Ratified**: 2026-07-06 | **Last Amended**: 2026-07-06
