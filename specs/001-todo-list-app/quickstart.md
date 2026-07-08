# Quickstart: To-Do List Web App

## Prerequisites

- Any modern web browser.
- [Node.js](https://nodejs.org/) (v18+) installed, only to run the unit tests — not required to run the app itself.

## Run the App

No build step required, but the app **must** be served over `http://`, not opened via a
`file://` path — browsers block `<script type="module">` from loading under `file://`, so the
page would render with no JavaScript wired up:

1. Serve the project root with any static file server, e.g. `npx serve .` (or `python -m http.server`).
2. Open the served URL (e.g. `http://localhost:3000`) in a browser.
3. Verify the app loads with an empty task list (first run) — see `data-model.md` / FR-009.

## Validate Core Scenarios

Follow these to confirm the feature works end-to-end (maps to spec.md User Stories):

1. **Add a task** (US1): Type a task description, submit. Confirm it appears in the list, not done.
   Try submitting blank/whitespace-only input — confirm nothing is added (FR-002).
2. **Mark done / undone** (US2): Click a task to mark it done — confirm visual state changes.
   Click again — confirm it returns to not-done.
3. **Delete a task** (US3): Delete a task — confirm it disappears from the list immediately.
4. **Persistence** (US4): Add a few tasks, mark some done, then refresh the page. Confirm all
   tasks reappear with the same text and done/not-done status, in original creation order.
   Delete a task, refresh again — confirm the deleted task does not reappear.
5. **Due date & overdue highlighting** (US5): Add a task and set a due date in the past — confirm
   it is highlighted in red. Add another task with a due date of today or in the future — confirm
   it is not highlighted. Mark the overdue task done — confirm the red highlight disappears. Clear
   the due date from a still-overdue task — confirm the highlight disappears. Refresh the page —
   confirm the due dates and highlighting are unchanged (FR-014).
6. **Priority & sorting** (US6): Add a Low priority task, then a High priority task, then a Medium
   priority task (in that order) — confirm the list displays High, then Medium, then Low, regardless
   of add order. Add a second High priority task — confirm it appears after the first High task but
   before any Medium/Low task (creation-order tie-break). Change a Low task to High — confirm it
   immediately moves to the top of the High group. Leave a task's priority unset — confirm it
   defaults to and displays as Medium. Refresh the page — confirm every task's priority and the
   overall sort order are unchanged; also re-check that due dates/overdue highlighting and done
   status from the earlier scenarios are still correct (i.e. this feature did not regress US1-US5).

## Run Unit Tests

Core logic in `js/tasks.js` (see `contracts/tasks-module-api.md`) is unit tested independently of
the DOM:

```bash
node --test
```

Expected: all tests pass, covering `createTask`, `addTask`, `toggleTask`, `deleteTask`,
`parseStoredTasks`, `setDueDate`, `isOverdue`, `setPriority`, and `sortTasksForDisplay` per the
contract in `contracts/tasks-module-api.md`.
