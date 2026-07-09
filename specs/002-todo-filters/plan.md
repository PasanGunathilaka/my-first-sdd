# Implementation Plan: Todo Filters (All / Active / Completed)

**Branch**: `002-todo-filters` | **Date**: 2026-07-09 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/002-todo-filters/spec.md`

**Note**: This template is filled in by the `/speckit-plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Add an All / Active / Completed view filter to the existing to-do app. The filter is transient
client-side UI state (defaults to "All" on every load, per spec Assumptions) — it changes only
which tasks are rendered, never the stored task data, order, or the existing add/edit/complete/
delete behavior. Implemented as a pure, DOM-independent `filterTasksForDisplay(tasks, filter)`
function in `js/tasks.js`, applied at render time alongside the existing `sortTasksForDisplay`,
plus a small UI control wired in `js/app.js`/`js/ui.js` — following the same pattern already used
for due-date and priority in this codebase.

## Technical Context

**Language/Version**: JavaScript (ES2020+), HTML5, CSS3 — no transpilation/build step (unchanged).

**Primary Dependencies**: None. Vanilla JS/DOM APIs only (unchanged).

**Storage**: Browser `localStorage` for task data only (unchanged schema — see
`specs/001-todo-list-app/contracts/storage-schema.md`). Filter selection is NOT persisted (spec
Assumptions: resets to "All" on load).

**Testing**: Node's built-in test runner (`node --test`) for the new pure `filterTasksForDisplay`
function in `js/tasks.js`; manual browser walkthrough for the filter control UI (see
`quickstart.md`).

**Target Platform**: Modern desktop and mobile web browsers; static files only, no server required (unchanged).

**Project Type**: Single-page static web app (frontend only, no backend) (unchanged).

**Performance Goals**: Filter switch and list updates reflect instantly (<100ms perceived delay), consistent with existing add/toggle/delete responsiveness.

**Constraints**: Must work fully offline after initial load; no build tooling or bundler (unchanged). Filtering must not mutate stored task data or order (FR-011).

**Scale/Scope**: Same as existing app — single user per browser/device, tens to low hundreds of tasks, one view/page plus three filter states.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Check | Result |
|-----------|-------|--------|
| I. Clean Code | New filter logic added as one small pure function in the existing `tasks.js` module, following the exact shape of `sortTasksForDisplay`; no new files, layers, or abstractions. | PASS |
| II. Test-First for Core Logic | `filterTasksForDisplay` is pure and DOM-independent, unit tested via `node --test` before being wired into `js/app.js` render flow. | PASS |
| III. Simplicity | Filter is in-memory UI state (a single module-level variable), no persistence layer, no framework, no new data model field. Simplest structure satisfying the spec. | PASS |

No violations identified. Complexity Tracking table not needed.

## Project Structure

### Documentation (this feature)

```text
specs/002-todo-filters/
├── plan.md              # This file (/speckit-plan command output)
├── research.md          # Phase 0 output (/speckit-plan command)
├── data-model.md        # Phase 1 output (/speckit-plan command)
├── quickstart.md        # Phase 1 output (/speckit-plan command)
├── contracts/           # Phase 1 output (/speckit-plan command)
└── tasks.md             # Phase 2 output (/speckit-tasks command - NOT created by /speckit-plan)
```

### Source Code (repository root)

```text
index.html              # add filter control markup (All/Active/Completed)
css/
└── styles.css          # add styling for filter control + active-filter indicator

js/
├── tasks.js             # add filterTasksForDisplay(tasks, filter) — pure function
├── ui.js                 # render(): apply filter before/alongside existing sort; empty-state per filter
├── app.js                 # hold currentFilter (in-memory, not persisted); wire filter control clicks; re-render on task changes (existing add/toggle/delete/setDueDate/setPriority flows unchanged)
└── storage.js            # unchanged — filter selection is not persisted

tests/
└── tasks.test.js         # add unit tests for filterTasksForDisplay
```

**Structure Decision**: Reuses the existing single-page static app structure from
`001-todo-list-app` unchanged. No new files — the filter is one pure function added to
`js/tasks.js`, one render-time call added in `js/ui.js`/`js/app.js`, and a small control added to
`index.html`/`css/styles.css`. No backend, no new module, no new storage.

## Complexity Tracking

Not applicable — no Constitution Check violations.
