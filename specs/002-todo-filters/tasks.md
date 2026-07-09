---

description: "Task list template for feature implementation"
---

# Tasks: Todo Filters (All / Active / Completed)

**Input**: Design documents from `/specs/002-todo-filters/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: Included for the new pure logic (`filterTasksForDisplay`) per Constitution Principle II (Test-First for Core Logic). UI wiring is verified manually via `quickstart.md` (this app has no DOM test harness, matching the existing `001-todo-list-app` pattern).

**Organization**: Tasks are grouped by user story (from `spec.md`) to enable independent implementation and testing of each story. No Setup phase is needed — this feature reuses the existing `001-todo-list-app` project structure unchanged (no new dependencies, files, or tooling).

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3)
- Exact file paths are included in every task description

---

## Phase 1: Foundational (Blocking Prerequisites)

**Purpose**: Core filtering logic that every user story depends on

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T001 [P] Write unit tests for `filterTasksForDisplay(list, filter)` in `tests/tasks.test.js`, covering: `filter === "all"` returns every task unchanged; `filter === "active"` returns only `done === false` tasks; `filter === "completed"` returns only `done === true` tasks; empty input list returns `[]` for every filter value; the returned array is a new array and the input `list` is not mutated or reordered. Per `contracts/tasks-module-api.md`. These tests MUST fail until T002 is done.
- [ ] T002 Implement `filterTasksForDisplay(list, filter)` in `js/tasks.js` as a pure function (no DOM/storage access), handling exactly the three known filter values `"all" | "active" | "completed"` — no speculative fallback branch for other values, since callers only ever pass one of these three (per `contracts/tasks-module-api.md`, Constitution III — Simplicity). Depends on T001 (tests must exist and fail first).

**Checkpoint**: `node --test` passes for the new `filterTasksForDisplay` cases — foundation ready, user story implementation can begin.

---

## Phase 2: User Story 1 - Filter tasks by completion state (Priority: P1) 🎯 MVP

**Goal**: User can select All / Active / Completed and see only the matching tasks, with the active filter clearly indicated and defaulting to "All" on load.

**Independent Test**: Create a mix of active and completed tasks; select "Active" and "Completed" in turn and confirm the visible list matches each state; select "All" and confirm every task reappears.

### Implementation for User Story 1

- [ ] T003 [US1] Add three filter controls ("All", "Active", "Completed") to the markup in `index.html`, placed near the task list, with "All" reflecting the default selected state (FR-001, FR-002).
- [ ] T004 [P] [US1] Add styling in `css/styles.css` for the filter controls and a visual indicator class for whichever control is currently active (FR-006).
- [ ] T005 [US1] In `js/app.js`, add an in-memory `currentFilter` variable defaulting to `"all"` (not persisted to `localStorage` — see `data-model.md`), and a click handler on the filter controls that sets `currentFilter` to the clicked control's value and calls the existing `render()` (FR-002, FR-007). Clicking the already-active control is a no-op by construction (setting the same value and re-rendering produces an identical view — no special-case code needed). Depends on T002, T003.
- [ ] T006 [US1] Update `render()` in `js/app.js` to compute the displayed list as `filterTasksForDisplay(sortTasksForDisplay(tasks), currentFilter)` before passing it to `renderTaskList` (FR-003, FR-004, FR-005). Depends on T002, T005.
- [ ] T007 [US1] In `js/app.js`, toggle the active-filter indicator class (added in T004) onto the currently selected control each time `render()` runs, and remove it from the others (FR-006). Depends on T004, T005.

**Checkpoint**: Run `quickstart.md` scenarios 1–4 and 8 manually (default "All" view, switch to Active, switch to Completed, back to All, no-op re-click) — User Story 1 is fully functional and testable independently.

---

## Phase 3: User Story 2 - Filter state stays consistent as tasks change (Priority: P2)

**Goal**: While a filter is active, adding/editing/completing/deleting tasks keeps the filtered view correct immediately, with no need to re-select the filter.

**Independent Test**: With "Active" selected, add a task, complete an existing task, and delete a task; confirm the view updates correctly after each action without touching the filter controls.

### Implementation for User Story 2

- [ ] T008 [US2] Verify every task-mutating handler in `js/app.js` (add/submit, toggle-done, set-due-date, set-priority, delete — the `change`/`click`/`submit` listeners on `#task-form` and `#task-list`) calls the updated `render()` from T006 after mutating `tasks`, so the active filter is re-applied on every change with no stale items (FR-008, FR-009). If any handler is found not calling `render()`, fix it in `js/app.js`. Depends on T006.
- [ ] T009 [US2] Confirm in `js/tasks.js` that none of `addTask`, `toggleTask`, `deleteTask`, `setDueDate`, `setPriority` are altered by this feature — filtering must remain purely a display-time concern with zero changes to stored task data or order (FR-011). No code change expected; this is a verification pass over the existing functions against `data-model.md`.

**Checkpoint**: Run `quickstart.md` scenarios 5–6 manually (live updates while Active-filtered: complete/add/delete; live updates on Completed: un-complete) — User Stories 1 AND 2 both work independently.

---

## Phase 4: User Story 3 - Filter reflects an empty result clearly (Priority: P3)

**Goal**: Selecting a filter with zero matching tasks shows a clear empty-state message instead of a blank or misleading list.

**Independent Test**: Select "Completed" when no tasks are completed and confirm an empty-state message appears instead of a blank list; repeat for "Active" when all tasks are completed.

### Implementation for User Story 3

- [ ] T010 [US3] Update `renderTaskList` in `js/ui.js` to accept the active filter (or a precomputed message) and, when the passed-in (already-filtered) list is empty, show a filter-aware empty-state message: `"No tasks yet — add one above."` when `currentFilter === "all"` and there are truly zero tasks overall, `"No active tasks."` when `currentFilter === "active"`, and `"No completed tasks."` when `currentFilter === "completed"` (FR-010, addresses the empty-state message gap flagged in plan review). Depends on T006.
- [ ] T011 [US3] Update the call to `renderTaskList` in `js/app.js`'s `render()` to pass `currentFilter` (or the derived message) alongside the filtered/sorted list, per the signature change in T010. Depends on T010.

**Checkpoint**: Run `quickstart.md` scenario 7 manually (empty "Completed" and empty "Active" each show their own correct message, not the generic "no tasks yet" text) — all user stories now independently functional.

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Full-feature verification across all stories together

- [ ] T012 [P] Run `node --test` and confirm the full suite passes, including the new `filterTasksForDisplay` tests from T001 and all pre-existing tests in `tests/tasks.test.js`.
- [ ] T013 Run the full `quickstart.md` scenario list end-to-end (scenarios 1–9), including scenario 9's regression pass of every `specs/001-todo-list-app/quickstart.md` scenario (add, mark done/undone, delete, due date/overdue highlighting, priority sort, persistence across refresh) under each of the three filters, confirming FR-009 and FR-011 hold with no regressions.

**Checkpoint**: All acceptance criteria in `spec.md` met; feature ready for review/PR.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Foundational (Phase 1)**: No dependencies — start immediately. BLOCKS all user stories.
- **User Story 1 (Phase 2)**: Depends on Phase 1 (needs `filterTasksForDisplay`).
- **User Story 2 (Phase 3)**: Depends on Phase 2 (verifies the `render()` flow US1 builds).
- **User Story 3 (Phase 4)**: Depends on Phase 2 (extends `renderTaskList`/`render()` from US1); independent of US2.
- **Polish (Phase 5)**: Depends on all desired user stories being complete.

### Within Each Phase

- T001 (tests) before T002 (implementation) — test-first for core logic.
- T003/T004 (markup/styling, parallel) before T005 (wiring, needs the elements to exist).
- T005 before T006 (render needs `currentFilter` to exist) before T007 (indicator needs render's call site).
- T008/T009 are verification-only and can run once T006 exists.
- T010 before T011 (signature change before call-site update).

### Parallel Opportunities

- T001 has no sibling in Phase 1 to parallelize with (T002 depends on it).
- T003 and T004 (`index.html` and `css/styles.css`) are different files and can be done in parallel.
- T012 (unit tests) and T013 (manual quickstart) in Phase 5 can run in parallel — different activities, no shared file.

---

## Parallel Example: User Story 1

```bash
# T003 and T004 touch different files and have no dependency on each other:
Task: "Add filter controls markup to index.html"
Task: "Add filter control + active-indicator styling to css/styles.css"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Foundational (`filterTasksForDisplay` + tests).
2. Complete Phase 2: User Story 1 (filter controls + basic filtering).
3. **STOP and VALIDATE**: Run `quickstart.md` scenarios 1–4, 8. This alone is a demoable, working filter feature.

### Incremental Delivery

1. Foundational → Foundation ready.
2. Add User Story 1 → validate independently → this is the MVP.
3. Add User Story 2 → validate independently (live-update correctness through existing add/edit/complete/delete flows).
4. Add User Story 3 → validate independently (empty-state clarity).
5. Polish → full regression pass, ready for PR.

---

## Notes

- No Setup phase: this feature adds no new dependencies, build tooling, or project structure — it extends the existing `001-todo-list-app` files in place.
- [P] tasks = different files, no dependencies.
- [Story] label maps each task to its user story for traceability back to `spec.md`.
- Per the plan review: the `filterTasksForDisplay` contract's "unrecognized filter → all" fallback was intentionally dropped from T002 as unreachable/speculative (Constitution III).
- Commit after each task or logical group; stop at any checkpoint to validate a story independently before moving on.
