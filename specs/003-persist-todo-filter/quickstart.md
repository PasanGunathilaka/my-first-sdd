# Quickstart: Persist Selected Todo Filter Across Refresh

## Prerequisites

Same as `specs/002-todo-filters/quickstart.md`: any modern browser; Node.js (v18+) only to run
unit tests.

## Run the App

Unchanged — serve the project root over `http://` (e.g. `npx serve .`), do not open via `file://`.

## Validate Core Scenarios

Maps to `spec.md` User Stories:

1. **First-ever visit** (US1, AC4): Clear `localStorage`, load the app. Confirm "All" is selected
   (no stored preference yet) — matches existing `002-todo-filters` default (FR-003).
2. **Filter survives refresh** (US1, AC1–2): Select "Active", refresh the page. Confirm "Active" is
   still shown as selected and only active tasks are displayed. Repeat for "Completed".
3. **"All" survives refresh too** (US1, AC3): With "All" selected, refresh. Confirm "All" remains
   selected (no regression from the always-reset-to-All behavior in `002-todo-filters`).
4. **Corrupted/unknown stored value falls back to "All"** (Edge Cases, FR-004): In the browser
   console, run `localStorage.setItem('todo-list.filter', 'not-a-real-filter')`, then refresh.
   Confirm the app shows "All" selected, not an error or blank filter state. Repeat with
   `localStorage.removeItem('todo-list.filter')`.
5. **Restored filter still live-updates** (US2): Select "Active", refresh (confirms restore), then
   add a task, complete a visible task, and delete a task — confirm the view updates immediately
   exactly as in `002-todo-filters`'s quickstart, with no need to reselect the filter.
6. **Restored filter still shows correct empty state** (US2, AC3): Select "Completed" with no
   completed tasks, refresh, confirm the "No completed tasks." empty-state message
   (`specs/002-todo-filters`) still appears correctly after the restore.
7. **Regression check** (spec Success Criteria SC-003): Re-run the `001-todo-list-app` and
   `002-todo-filters` quickstart scenarios once, confirming task data persistence, add/edit/
   complete/delete, due dates, priority sort, filtering, and empty states are all unaffected by
   this feature.

## Run Unit Tests

```bash
node --test
```

Expected: all existing tests still pass, plus new tests for `normalizeFilter` per
`contracts/tasks-module-api.md` (valid values pass through, invalid/missing values fall back to
`"all"`).
