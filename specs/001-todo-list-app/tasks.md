---

description: "Task list for To-Do List Web App"
---

# Tasks: To-Do List Web App

**Input**: Design documents from `/specs/001-todo-list-app/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: Included and REQUIRED for `js/tasks.js` — Constitution Principle II mandates tests for
core logic. Each core-logic function gets a unit test in `tests/tasks.test.js`, written before its
implementation, run via `node --test`. DOM/UI wiring is validated manually via `quickstart.md`.

**Organization**: Tasks are grouped by user story (from spec.md) to enable independent
implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3, US4)
- Paths are relative to the repository root (single static frontend project, no `src/` split — see plan.md)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project skeleton, no behavior yet

- [X] T001 Create project directory structure per plan.md: `index.html`, `css/`, `js/`, `tests/` at repository root
- [X] T002 [P] Create `css/styles.css` with base layout/styling for the task input, add control, and task list (no framework, plain CSS)
- [X] T003 [P] Add a trivial passing test in `tests/tasks.test.js` (e.g. `assert.ok(true)`) and confirm `node --test` runs successfully, to validate the test setup before real tests are added

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared scaffolding that every user story needs. No user-story behavior is implemented here.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T004 Create `index.html` skeleton: text input for a new task, an "Add" control, an empty `<ul id="task-list"></ul>`, and a `<script type="module" src="js/app.js"></script>` tag
- [X] T005 Implement `js/storage.js` with `loadRaw()` (reads the `todo-list.tasks` key from `localStorage`, returns raw string or `null`) and `saveRaw(json)` (writes a string to that key), per `contracts/storage-schema.md`
- [X] T006 [P] Create empty module stubs `js/tasks.js` (will hold pure core logic) and `js/ui.js` (will hold DOM rendering/wiring), and `js/app.js` that starts with an in-memory `let tasks = []` and calls a not-yet-implemented `renderTaskList(tasks)` on load

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Add a Task (Priority: P1) 🎯 MVP

**Goal**: A user can type a task description and see it added to the visible list, not done.

**Independent Test**: Open the app, type a task, submit it, and verify it appears in the list marked as not done; verify submitting blank/whitespace-only input adds nothing.

### Tests for User Story 1

- [X] T007 [P] [US1] Unit tests for `createTask(text)` in `tests/tasks.test.js`: trims input and returns a `Task` with `done: false` and a unique `id`/`createdAt` for valid text; returns `null` for empty or whitespace-only text (FR-002) — write these to FAIL first, per `contracts/tasks-module-api.md`
- [X] T008 [P] [US1] Unit tests for `addTask(list, task)` in `tests/tasks.test.js`: returns a new array with `task` appended, preserves existing order, does not mutate the input array (FR-001, FR-008) — write these to FAIL first

### Implementation for User Story 1

- [X] T009 [US1] Implement `createTask(text)` and `addTask(list, task)` in `js/tasks.js` per `contracts/tasks-module-api.md`, making T007-T008 pass (depends on: T007, T008)
- [X] T010 [P] [US1] Implement `renderTaskList(tasks)` in `js/ui.js`: clears and redraws `#task-list` from the given array, showing each task's text and not-done state (depends on: T004)
- [X] T011 [US1] Wire the "Add" control in `js/ui.js`/`js/app.js`: on submit, call `createTask` with the input value; if non-null, call `addTask`, update the in-memory list, clear the input, and call `renderTaskList` (depends on: T009, T010)
- [X] T012 [US1] After a successful add, persist the updated list via `js/storage.js` `saveRaw(JSON.stringify(list))` (FR-006 write-path) (depends on: T011, T005)

**Checkpoint**: User Story 1 is fully functional and independently testable — tasks can be added and are saved on every add.

---

## Phase 4: User Story 2 - Mark a Task as Done (Priority: P1)

**Goal**: A user can mark a task done, and unmark it, with the change visible immediately.

**Independent Test**: Add a task, mark it done and confirm the visual state changes, then unmark it and confirm it reverts.

### Tests for User Story 2

- [X] T013 [P] [US2] Unit tests for `toggleTask(list, id)` in `tests/tasks.test.js`: flips `done` for the matching task, is a no-op for an unknown `id`, does not mutate the input array, preserves order (FR-003, FR-004) — write these to FAIL first, per `contracts/tasks-module-api.md`

### Implementation for User Story 2

- [X] T014 [US2] Implement `toggleTask(list, id)` in `js/tasks.js` per `contracts/tasks-module-api.md`, making T013 pass (depends on: T013)
- [X] T015 [US2] Extend `renderTaskList` in `js/ui.js` to render each task's done/not-done state (e.g. checkbox or strikethrough) and attach a toggle control per task (depends on: T010)
- [X] T016 [US2] Wire the toggle control in `js/ui.js`/`js/app.js`: call `toggleTask`, update the in-memory list, persist via `js/storage.js` `saveRaw`, and re-render (depends on: T014, T015, T005)

**Checkpoint**: User Stories 1 and 2 both work independently — tasks can be added and marked done/undone.

---

## Phase 5: User Story 3 - Delete a Task (Priority: P2)

**Goal**: A user can permanently remove any task, done or not.

**Independent Test**: Add a task, delete it, and confirm it no longer appears in the list.

### Tests for User Story 3

- [X] T017 [P] [US3] Unit tests for `deleteTask(list, id)` in `tests/tasks.test.js`: removes the matching task, is a no-op for an unknown `id`, does not mutate the input array, preserves order of remaining tasks (FR-005) — write these to FAIL first, per `contracts/tasks-module-api.md`

### Implementation for User Story 3

- [X] T018 [US3] Implement `deleteTask(list, id)` in `js/tasks.js` per `contracts/tasks-module-api.md`, making T017 pass (depends on: T017)
- [X] T019 [US3] Add a delete control per task in `renderTaskList` in `js/ui.js` (depends on: T010)
- [X] T020 [US3] Wire the delete control in `js/ui.js`/`js/app.js`: call `deleteTask`, update the in-memory list, persist via `js/storage.js` `saveRaw`, and re-render (depends on: T018, T019, T005)

**Checkpoint**: User Stories 1, 2, and 3 all work independently — tasks can be added, toggled, and deleted, with every change saved.

---

## Phase 6: User Story 4 - Tasks Persist Across Refresh (Priority: P1)

**Goal**: Reloading the app restores the exact saved list, including done/not-done status; a missing or corrupted save is treated as an empty list rather than an error.

**Independent Test**: Add tasks, mark some done, delete one, then refresh the page; confirm the remaining tasks and their statuses match exactly and the deleted task does not reappear.

### Tests for User Story 4

- [X] T021 [P] [US4] Unit tests for `parseStoredTasks(raw)` in `tests/tasks.test.js`: a valid JSON array string returns the equivalent array; `null`, invalid JSON, or a non-array value all return `[]` (FR-009) — write these to FAIL first, per `contracts/tasks-module-api.md`

### Implementation for User Story 4

- [X] T022 [US4] Implement `parseStoredTasks(raw)` in `js/tasks.js` per `contracts/tasks-module-api.md`, making T021 pass (depends on: T021)
- [X] T023 [US4] Update `js/app.js` startup: read the raw value via `js/storage.js` `loadRaw()`, pass it through `parseStoredTasks`, use the result (instead of an empty array) as the initial in-memory list, then call `renderTaskList` (FR-007) (depends on: T022, T006, T005)

**Checkpoint**: All four user stories are independently functional and the full add/toggle/delete/persist loop is closed end-to-end.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Edge cases and final validation across all stories

- [X] T024 [P] Add an empty-state message in `renderTaskList` (`js/ui.js`) for when the task list has no items (Edge Cases: empty list, deleting the last task)
- [X] T025 [P] Verify in `css/styles.css` that a very long task description wraps/truncates without breaking the list layout (Edge Cases: long text)
- [X] T026 Run `node --test` and confirm every unit test (T007, T008, T013, T017, T021 and their implementations) passes
- [X] T027 Manually execute every scenario in `quickstart.md` in a browser and confirm expected outcomes for all four user stories

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundational (Phase 2)**: Depends on Setup — BLOCKS all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational only
- **User Story 2 (Phase 4)**: Depends on Foundational; reuses `renderTaskList` from US1 (T010) but has no other cross-story dependency
- **User Story 3 (Phase 5)**: Depends on Foundational; reuses `renderTaskList` from US1 (T010)
- **User Story 4 (Phase 6)**: Depends on Foundational; independent of US2/US3 logic, only needs the storage wrapper (T005) and the app entry point stub (T006)
- **Polish (Phase 7)**: Depends on all four user stories being complete

### Within Each User Story

- Unit tests for a story's core-logic function(s) are written first and must fail before that function is implemented (Constitution Principle II)
- Core logic (`js/tasks.js`) before UI wiring (`js/ui.js`/`js/app.js`) that calls it
- Story is complete and independently checkpointed before moving to the next priority

### Parallel Opportunities

- T002 and T003 (Setup) can run in parallel
- T007 and T008 (US1 tests) can run in parallel with each other
- Once Foundational (Phase 2) is done, the four stories' *test* tasks (T007/T008, T013, T017, T021) can all be written in parallel since each targets a distinct function in `js/tasks.js`
- Implementation tasks within a story are mostly sequential (core logic → UI → wiring) because they touch the same files in sequence

---

## Parallel Example: User Story 1

```bash
# Launch both core-logic unit tests for User Story 1 together:
Task: "Unit tests for createTask(text) in tests/tasks.test.js"
Task: "Unit tests for addTask(list, task) in tests/tasks.test.js"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1 (Add a Task)
4. **STOP and VALIDATE**: Open the app, add tasks, confirm they appear correctly
5. Demo if ready — note that without US4, the list will not survive a refresh yet

### Incremental Delivery

1. Setup + Foundational → foundation ready
2. Add User Story 1 → validate → tasks can be added (MVP!)
3. Add User Story 2 → validate → tasks can be marked done/undone
4. Add User Story 3 → validate → tasks can be deleted
5. Add User Story 4 → validate → the full list now survives a page refresh
6. Polish → validate every scenario in `quickstart.md`

---

## Notes

- [P] tasks touch different files/functions and have no dependency on an incomplete task
- [Story] label maps each task to its user story for traceability back to spec.md
- Commit after each task or logical group
- Stop at any checkpoint to validate a story independently before continuing
- Total: 27 tasks across Setup, Foundational, 4 user stories, and Polish
