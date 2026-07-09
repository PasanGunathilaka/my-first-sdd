---

description: "Task list template for feature implementation"
---

# Tasks: Persist Selected Todo Filter Across Refresh

**Input**: Design documents from `/specs/003-persist-todo-filter/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: Included for the new pure logic (`normalizeFilter`) per Constitution Principle II (Test-First for Core Logic). Storage wiring and UI restore behavior are verified manually via `quickstart.md`, matching the existing `001-todo-list-app`/`002-todo-filters` pattern (this app has no DOM/localStorage test harness).

**Organization**: Tasks are grouped by user story (from `spec.md`) to enable independent implementation and testing. No Setup phase is needed — this is a delta on the existing `001-todo-list-app`/`002-todo-filters` project structure; no new dependencies, files, or tooling are introduced. Per the plan review, `specs/001-todo-list-app` is not modified by any task below.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2)
- Exact file paths are included in every task description

---

## Phase 1: Foundational (Blocking Prerequisites)

**Purpose**: The validation logic and storage primitives every user story depends on

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T001 [P] Write unit tests for `normalizeFilter(value)` in `tests/tasks.test.js`: valid values (`"all"`, `"active"`, `"completed"`) pass through unchanged; `null`, `undefined`, an empty string, an arbitrary string, and a non-string value all normalize to `"all"`. Per `contracts/tasks-module-api.md`. These tests MUST fail until T002 is done.
- [X] T002 Implement `normalizeFilter(value)` in `js/tasks.js` as a pure function (no DOM/storage access) per `contracts/tasks-module-api.md`. Depends on T001 (tests must exist and fail first).
- [X] T003 [P] Add `loadFilterRaw()` and `saveFilterRaw(filter)` to `js/storage.js`, mirroring the existing `loadRaw`/`saveRaw` but against the new `"todo-list.filter"` key (per `contracts/storage-schema.md`). These store/retrieve the filter value as a **raw string** — no `JSON.stringify`/`JSON.parse`, unlike `saveRaw`/`loadRaw` which handle the JSON-encoded task array. No new unit test needed: this is a trivial `localStorage` passthrough with no branching logic, consistent with how `loadRaw`/`saveRaw` are untested today.

**Checkpoint**: `node --test` passes for the new `normalizeFilter` cases — foundation ready, user story implementation can begin.

---

## Phase 2: User Story 1 - Filter selection survives a page refresh (Priority: P1) 🎯 MVP

**Goal**: The selected filter (All/Active/Completed) is restored after a page refresh, defaulting to "All" on first visit or when the stored value is missing/corrupted/unrecognized.

**Independent Test**: Select "Active", refresh the page, confirm "Active" is still selected and only active tasks are shown. Repeat for "Completed" and "All". Then corrupt the stored value via the browser console and refresh, confirming a safe fallback to "All".

### Implementation for User Story 1

- [X] T004 [US1] In `js/app.js`, change the `currentFilter` initialization from the hardcoded `'all'` to `normalizeFilter(loadFilterRaw())` (per `contracts/ui-contract.md`, spec FR-002, FR-003, FR-004). Depends on T002, T003.
- [X] T005 [US1] In `js/app.js`'s filter-button click handler, call `saveFilterRaw(currentFilter)` right after `currentFilter` is reassigned, alongside the existing `render()` call — do not call the task-data `persist()` here (spec FR-001, FR-005, FR-006). Depends on T003, T004.

**Checkpoint**: Run `quickstart.md` scenarios 1–4 manually (first-visit defaults to "All"; Active/Completed/All each survive a refresh; a corrupted or missing stored value falls back to "All" with no error) — User Story 1 is fully functional and testable independently. This alone is a demoable, working persistence feature.

---

## Phase 3: User Story 2 - Remembered filter still behaves like a live filter (Priority: P2)

**Goal**: A filter restored after refresh behaves identically to a freshly-clicked filter — live updates on task changes, correct filter-specific empty states — with no regressions to `001-todo-list-app` or `002-todo-filters` behavior.

**Independent Test**: Refresh with "Active" restored, then add/complete/delete tasks and confirm the view updates live exactly as before the refresh, with no need to reselect the filter.

### Implementation for User Story 2

- [X] T006 [US2] Verify that `render()`, `renderTaskList`'s filter-aware empty-state messages, and every task-mutating handler in `js/app.js` require no changes to work correctly with a restored (rather than freshly-clicked) `currentFilter` — they already operate purely on whatever `currentFilter` currently holds (per `contracts/ui-contract.md`). No code change expected; this is a verification pass over `js/app.js` and `js/ui.js` against `data-model.md`.
- [X] T007 [US2] Run `quickstart.md` scenario 7's full regression pass: re-run the `specs/001-todo-list-app` and `specs/002-todo-filters` quickstart scenarios once (task add/edit/complete/delete, due dates, priority sort, task persistence, filtering, empty states) and confirm none are affected by this feature (spec Success Criteria SC-003).

**Checkpoint**: Run `quickstart.md` scenarios 5–7 manually (restored filter live-updates on add/complete/delete; restored "Completed" filter shows the correct empty state; full 001+002 regression pass) — both user stories independently functional, no regressions.

---

## Phase 4: Polish & Cross-Cutting Concerns

**Purpose**: Full-feature verification across both stories together

- [X] T008 [P] Run `node --test` and confirm the full suite passes, including the new `normalizeFilter` tests from T001 and all pre-existing tests.

**Checkpoint**: All acceptance criteria in `spec.md` met; feature ready for review/PR. `specs/001-todo-list-app` confirmed unmodified (no task above touches its files or its approved spec).

---

## Dependencies & Execution Order

### Phase Dependencies

- **Foundational (Phase 1)**: No dependencies — start immediately. BLOCKS all user stories.
- **User Story 1 (Phase 2)**: Depends on Phase 1 (needs `normalizeFilter`, `loadFilterRaw`/`saveFilterRaw`).
- **User Story 2 (Phase 3)**: Depends on Phase 2 (verifies the restore-then-live-update flow US1 builds).
- **Polish (Phase 4)**: Depends on all desired user stories being complete.

### Within Each Phase

- T001 (tests) before T002 (implementation) — test-first for core logic.
- T003 has no dependency on T001/T002 and can run in parallel with them (different file, no shared logic).
- T004 before T005 (seeding the initial value before wiring the save-on-change path is the more natural order, though both touch `js/app.js` so they are not parallel).
- T006 before T007 (confirm no code change is needed before running the full regression pass).

### Parallel Opportunities

- T001 and T003 are different files with no dependency on each other.
- T008 has no sibling in Phase 4 to parallelize with, but can be run any time after Phase 2 (T004/T005) independently of the Phase 3 manual verification tasks.

---

## Parallel Example: Foundational Phase

```bash
# T001 (tests/tasks.test.js) and T003 (js/storage.js) touch different files
# and have no dependency on each other:
Task: "Write unit tests for normalizeFilter in tests/tasks.test.js"
Task: "Add loadFilterRaw/saveFilterRaw to js/storage.js"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Foundational (`normalizeFilter` + tests, storage read/write functions).
2. Complete Phase 2: User Story 1 (seed on load, save on click).
3. **STOP and VALIDATE**: Run `quickstart.md` scenarios 1–4. This alone delivers the client's request — a filter that survives refresh.

### Incremental Delivery

1. Foundational → Foundation ready.
2. Add User Story 1 → validate independently → this is the MVP and satisfies the client's core ask.
3. Add User Story 2 → validate independently (live-update/empty-state correctness after restore, full regression pass).
4. Polish → final full-suite test run, ready for PR.

---

## Notes

- No Setup phase, no new dependencies or build tooling — this delta extends `001-todo-list-app`/`002-todo-filters` files in place.
- `specs/001-todo-list-app` is never touched by any task — confirmed in T007's regression pass and the Phase 4 checkpoint.
- [P] tasks = different files, no dependencies.
- [Story] label maps each task to its user story for traceability back to `spec.md`.
- Commit after each task or logical group; stop at either checkpoint to validate a story independently before moving on.
