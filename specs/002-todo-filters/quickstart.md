# Quickstart: Todo Filters (All / Active / Completed)

## Prerequisites

Same as `specs/001-todo-list-app/quickstart.md`: any modern browser; Node.js (v18+) only to run
unit tests.

## Run the App

Unchanged from `001-todo-list-app` — serve the project root over `http://` (e.g. `npx serve .`),
do not open via `file://`.

## Validate Core Scenarios

Maps to `spec.md` User Stories:

1. **Default view** (US1): Load the app fresh. Confirm "All" is shown as the active filter and
   every existing task is visible (FR-002, FR-005).
2. **Filter to Active** (US1): Add two tasks, mark one done. Click "Active". Confirm only the
   not-done task is shown (FR-003).
3. **Filter to Completed** (US1): With the same tasks, click "Completed". Confirm only the done
   task is shown (FR-004).
4. **Back to All** (US1): Click "All". Confirm both tasks are shown again (FR-005).
5. **Live updates while filtered** (US2): With "Active" selected, mark the visible task done —
   confirm it disappears immediately without re-clicking the filter (FR-008). Add a new task —
   confirm it appears immediately (new tasks are incomplete by default). Delete a visible task —
   confirm it disappears immediately.
6. **Live updates on Completed** (US2): Switch to "Completed", un-mark a completed task — confirm
   it disappears immediately.
7. **Empty filtered state** (US3): Delete/un-complete tasks until none are completed, click
   "Completed" — confirm an empty-state message is shown, not a blank list (FR-010). Same check for
   "Active" with no active tasks.
8. **No-op re-click** (Edge Cases): Click the already-active filter — confirm the view does not
   change.
9. **Regression check** (FR-009): Re-run the `001-todo-list-app` quickstart scenarios (add, mark
   done/undone, delete, due date/overdue highlighting, priority sort, persistence across refresh)
   with each filter selected in turn — confirm all existing behavior is unaffected by the active
   filter, and that filtering itself never changes stored task data, order, due dates, or
   priorities (FR-011).

## Run Unit Tests

```bash
node --test
```

Expected: all existing tests still pass, plus new tests for `filterTasksForDisplay` per
`contracts/tasks-module-api.md` (all/active/completed cases, empty-list case, purity/no-mutation
check).
