# Implementation Plan: Persist Selected Todo Filter Across Refresh

**Branch**: `003-persist-todo-filter` | **Date**: 2026-07-09 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/003-persist-todo-filter/spec.md`

**Note**: This template is filled in by the `/speckit-plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Delta on `specs/002-todo-filters`: the selected filter (All/Active/Completed) is now persisted to
`localStorage` under its own key, restored on page load (falling back to "All" if missing,
unreadable, or not one of the three known values), and updated every time the user picks a
different filter. Implemented as one new pure `normalizeFilter(value)` function in `js/tasks.js`
and two small storage functions (`loadFilterRaw`/`saveFilterRaw`) in `js/storage.js`, following the
exact pattern already used for task data. No changes to `specs/001-todo-list-app` behavior or to
the `Task` data model/storage key.

## Technical Context

**Language/Version**: JavaScript (ES2020+), HTML5, CSS3 — no transpilation/build step (unchanged).

**Primary Dependencies**: None. Vanilla JS/DOM APIs only (unchanged).

**Storage**: Browser `localStorage`. Adds one new key for the remembered filter, separate from the
existing task-data key (see `specs/001-todo-list-app/contracts/storage-schema.md` for the
unchanged task schema; this feature's new key is documented in `data-model.md` /
`contracts/storage-schema.md` below).

**Testing**: Node's built-in test runner (`node --test`) for the new pure `normalizeFilter`
function in `js/tasks.js`; manual browser walkthrough (refresh-and-check) for the storage
read/write wiring, consistent with how `js/storage.js` and DOM wiring are already tested in this
project.

**Target Platform**: Modern desktop and mobile web browsers; static files only, no server required (unchanged).

**Project Type**: Single-page static web app (frontend only, no backend) (unchanged).

**Performance Goals**: Restoring the filter on load and saving it on change are both synchronous,
single-key `localStorage` calls — no perceptible delay, consistent with existing task persistence.

**Constraints**: Must work fully offline after initial load; no build tooling or bundler
(unchanged). Restoring/saving the filter MUST NOT alter stored task data, order, or fields (spec
FR-006).

**Scale/Scope**: Same as existing app — single user per browser/device, one new small stored
value (a single string) in addition to the existing task list.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Check | Result |
|-----------|-------|--------|
| I. Clean Code | One new pure function (`normalizeFilter`) in the existing `tasks.js`, two small symmetrical functions (`loadFilterRaw`/`saveFilterRaw`) in the existing `storage.js`, mirroring `loadRaw`/`saveRaw` exactly. No new files, layers, or abstractions. | PASS |
| II. Test-First for Core Logic | `normalizeFilter` is pure and DOM/storage-independent, unit tested via `node --test` before being wired into `js/app.js`. | PASS |
| III. Simplicity | Reuses the existing `localStorage` mechanism with one new key; no new storage layer, no framework, no versioning/migration scheme (not needed — see Assumptions in spec.md). | PASS |

No violations identified. Complexity Tracking table not needed.

## Project Structure

### Documentation (this feature)

```text
specs/003-persist-todo-filter/
├── plan.md              # This file (/speckit-plan command output)
├── research.md          # Phase 0 output (/speckit-plan command)
├── data-model.md        # Phase 1 output (/speckit-plan command)
├── quickstart.md        # Phase 1 output (/speckit-plan command)
├── contracts/           # Phase 1 output (/speckit-plan command)
└── tasks.md             # Phase 2 output (/speckit-tasks command - NOT created by /speckit-plan)
```

### Source Code (repository root)

```text
js/
├── storage.js             # add loadFilterRaw()/saveFilterRaw() for the new "todo-list.filter" key (existing task-data key untouched)
├── tasks.js                # add normalizeFilter(value) — pure function, validates/falls back to "all"
├── app.js                   # read+normalize stored filter on init; save on every filter change
└── ui.js                     # unchanged (already filter-aware from 002-todo-filters)

tests/
└── tasks.test.js         # add unit tests for normalizeFilter
```

**Structure Decision**: Reuses the existing single-page static app structure from
`001-todo-list-app`/`002-todo-filters` unchanged. No new files — one new pure function in
`js/tasks.js`, two small functions in `js/storage.js`, and a few lines in `js/app.js`. No backend,
no new module, no change to `js/ui.js` (already filter-aware) or to the `Task` storage schema.

## Complexity Tracking

Not applicable — no Constitution Check violations.
