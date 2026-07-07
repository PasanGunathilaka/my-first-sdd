# Research: To-Do List Web App

All technology choices were specified directly by the user; no open unknowns remain from the
Technical Context. This document records the resulting decisions and rationale for reference.

## Decision: Plain HTML/CSS/JavaScript, no framework

**Rationale**: User explicitly requested no frameworks. A to-do list with add/complete/delete and
local persistence has no need for a component framework, router, or state-management library —
vanilla DOM APIs are sufficient and keep the app simple per Constitution Principle III (Simplicity).

**Alternatives considered**: React/Vue/Svelte — rejected, explicitly excluded by user and
unnecessary for this scope. A build tool (Vite/Webpack) — rejected, adds tooling complexity with
no benefit for a single-page, no-bundling app.

## Decision: Browser `localStorage` for persistence

**Rationale**: User explicitly requested `localStorage`. It satisfies FR-006 (persist tasks across
refresh) with zero backend/server, matching the "single-user, local to device" assumption in the
spec.

**Alternatives considered**: `IndexedDB` — rejected, overkill for a small flat list of tasks.
A backend + database — rejected, out of scope per spec assumptions (no cross-device sync required).

## Decision: Core task logic as pure, DOM-independent JS functions

**Rationale**: Constitution Principle II requires tests for core logic. Separating task
add/toggle/delete/validate logic from DOM rendering makes that logic directly unit-testable without
a browser or DOM emulation library, keeping the "no frameworks" constraint intact for the shipped app.

**Alternatives considered**: Testing through the DOM with a headless browser tool (e.g. Playwright) —
rejected as the primary approach; heavier dependency than needed for testing pure logic. May be
revisited later for end-to-end checks, but not required to satisfy the constitution for this feature.

## Decision: Node's built-in test runner (`node:test`) for unit tests

**Rationale**: Ships with Node.js, requires no additional dependency or framework, consistent with
Simplicity and "no frameworks" — it is a dev-time tool, not something shipped to the browser.

**Alternatives considered**: Jest/Vitest — rejected, an extra dependency not needed for a handful of
pure-function unit tests.

## Decision (Amendment 2026-07-07): Due date as a plain ISO date string, overdue via direct string/date comparison

**Rationale**: User explicitly asked to keep the existing stack and compare against today's date to
detect overdue. Storing the due date as an ISO `YYYY-MM-DD` string keeps it JSON-serializable for
`localStorage` (same schema shape as the rest of `Task`) and directly string-comparable with an ISO
"today" string — no `Date` parsing/timezone math needed for the overdue check itself. The
`isOverdue(task, today)` function takes `today` as a parameter (rather than calling `new Date()`
internally) so it stays pure and deterministic for unit tests.

**Alternatives considered**: Storing due date as a `Date` object or timestamp — rejected, `Date`
objects aren't directly JSON-serializable/comparable the same way and add timezone edge cases with
no benefit at this scope (date-only, no time-of-day per spec Assumptions). A date-handling library
(e.g. `date-fns`, `dayjs`) — rejected, unnecessary dependency for a single same-day-boundary string
comparison; violates "no frameworks"/Simplicity for no real gain.
