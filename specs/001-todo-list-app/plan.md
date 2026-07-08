# Implementation Plan: To-Do List Web App

**Branch**: `001-todo-list-app` | **Date**: 2026-07-06 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-todo-list-app/spec.md`

**Note**: This template is filled in by the `/speckit-plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

A single-page to-do list app: users add tasks, mark them done/undone, and delete them, with the
list persisted across page refreshes. Per explicit user direction, built with plain HTML, CSS, and
JavaScript — no frameworks — using browser `localStorage` for persistence. Core task logic (add,
toggle, delete, parse-from-storage) is implemented as pure, DOM-independent functions so it can be
unit tested per Constitution Principle II, while a thin UI layer wires that logic to the DOM.

**Amendment 1 (2026-07-07)**: Adds an optional due date per task and red highlighting of overdue
(past-due, not-done) tasks. Keeps the existing stack unchanged — plain HTML/CSS/JS, `localStorage`.
The due date is stored alongside the existing task fields (see `data-model.md`), and "overdue" is
computed with a pure, DOM-independent comparison function (today's date vs. the task's due date)
so it stays unit-testable per Constitution Principle II, exactly like the existing core logic.

**Amendment 2 (2026-07-07)**: Adds a `priority` (High/Medium/Low, default Medium) per task and
sorts the displayed list High-first, Medium, then Low, with creation order as the tie-break. Keeps
the existing stack unchanged. Sorting is implemented as a pure, DOM-independent function
(`sortTasksForDisplay`) applied at render time only — the stored/in-memory task order is untouched,
so existing add/toggle/delete/due-date logic, persistence, and overdue detection are unaffected.

## Technical Context

**Language/Version**: JavaScript (ES2020+), HTML5, CSS3 — no transpilation/build step.

**Primary Dependencies**: None. Vanilla JS/DOM APIs only, per explicit "no frameworks" direction.

**Storage**: Browser `localStorage` (client-side, per-browser/device — see `contracts/storage-schema.md`).

**Testing**: Node's built-in test runner (`node --test`) for the pure core-logic module (`js/tasks.js`), including the overdue-comparison function (tested with an injected "today" so results are deterministic regardless of the machine clock) and the new priority-sort function (tested on plain arrays, independent of storage/DOM); manual browser walkthrough for DOM/UI wiring (see `quickstart.md`).

**Target Platform**: Modern desktop and mobile web browsers; static files only, no server required.

**Project Type**: Single-page static web app (frontend only, no backend).

**Performance Goals**: UI reflects add/toggle/delete actions instantly (<100ms perceived delay) at the target scale.

**Constraints**: Must work fully offline after initial load (no network calls); no build tooling or bundler.

**Scale/Scope**: Single user per browser/device; task lists in the tens to low hundreds of items; one view/page.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Check | Result |
|-----------|-------|--------|
| I. Clean Code | Logic split into small, single-purpose modules (`storage.js`, `tasks.js`, `ui.js`, `app.js`); no build-step obscurity. Due-date/overdue and priority/sort logic added to the same `tasks.js` module, no new abstraction layer. | PASS |
| II. Test-First for Core Logic | `js/tasks.js` (add/toggle/delete/parse, `setDueDate`/`isOverdue`, plus the new `setPriority`/`sortTasksForDisplay`) is pure and DOM-independent, unit tested via `node --test` before being wired into the UI. | PASS |
| III. Simplicity | No framework, no bundler, no backend, no database — the simplest structure that satisfies the spec. Priority sort is a plain 2-key comparator (priority rank, then `createdAt`), no sorting library added. | PASS |

No violations identified. Complexity Tracking table not needed.

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit-plan command output)
├── research.md          # Phase 0 output (/speckit-plan command)
├── data-model.md        # Phase 1 output (/speckit-plan command)
├── quickstart.md        # Phase 1 output (/speckit-plan command)
├── contracts/           # Phase 1 output (/speckit-plan command)
└── tasks.md             # Phase 2 output (/speckit-tasks command - NOT created by /speckit-plan)
```

### Source Code (repository root)

```text
index.html              # single page: markup for input, task list, controls
css/
└── styles.css          # presentation only
js/
├── storage.js          # localStorage read/write (wraps contracts/storage-schema.md)
├── tasks.js            # pure core logic: createTask/addTask/toggleTask/deleteTask/parseStoredTasks
├── ui.js                # DOM rendering + event wiring, calls into tasks.js/storage.js
└── app.js              # entry point: wires storage -> tasks -> ui on load

tests/
└── tasks.test.js        # unit tests for js/tasks.js via `node --test`
```

**Structure Decision**: Single static frontend project at the repository root — no `src/`,
`backend/`, or `frontend/` split, since there is no backend and no build step. Core logic lives in
`js/tasks.js`, kept free of DOM/storage access so it satisfies Constitution Principle II via plain
Node-based unit tests in `tests/`, while `js/ui.js` and `js/app.js` handle browser wiring.

**Amendment 1**: No new files. Due date support extends the existing files in place — a date input in
`index.html`, an `.task-item--overdue` style in `css/styles.css`, and `setDueDate`/`clearDueDate`/
`isOverdue` added to `js/tasks.js` alongside the existing pure functions.

**Amendment 2**: No new files. Priority support extends the existing files in place — a priority
`<select>` in `index.html` (add form) and per task in `js/ui.js`, priority-tinted styles in
`css/styles.css`, and `setPriority`/`sortTasksForDisplay` added to `js/tasks.js`. `js/app.js` calls
`sortTasksForDisplay` only when handing the list to `renderTaskList`; the in-memory/stored array
itself stays in creation order so `addTask`/`toggleTask`/`deleteTask`/persistence are untouched.

## Complexity Tracking

*No violations — table not needed.*
