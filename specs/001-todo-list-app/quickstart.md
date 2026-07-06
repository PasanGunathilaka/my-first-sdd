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

## Run Unit Tests

Core logic in `js/tasks.js` (see `contracts/tasks-module-api.md`) is unit tested independently of
the DOM:

```bash
node --test
```

Expected: all tests pass, covering `createTask`, `addTask`, `toggleTask`, `deleteTask`, and
`parseStoredTasks` per the contract in `contracts/tasks-module-api.md`.
