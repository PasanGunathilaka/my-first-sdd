# Research: Persist Selected Todo Filter Across Refresh

No unresolved `NEEDS CLARIFICATION` markers remain in the Technical Context — this feature reuses
the existing stack, storage mechanism, and testing setup unchanged. The only open questions were
about approach, resolved below.

## Decision: Separate `localStorage` key for the filter, not merged into the task-data key

- **Decision**: Add a new key (`"todo-list.filter"`) alongside the existing task-data key
  (`"todo-list.tasks"`), read/written via two new functions in `js/storage.js`
  (`loadFilterRaw`/`saveFilterRaw`), mirroring the existing `loadRaw`/`saveRaw`.
- **Rationale**: The filter preference is not a task field and has no relationship to the `Task`
  entity (spec Key Entities) — merging it into the tasks array or wrapping it in an object would
  require changing the existing task storage schema and its parser (`parseStoredTasks`), which
  spec FR-006 and Constitution III (Simplicity) both argue against. A second flat string key is
  the simplest change that satisfies the spec, and it's fully additive: existing stored task data
  is read and written exactly as before.
- **Alternatives considered**: Storing `{ tasks: [...], filter: "..." }` as a single JSON blob
  under the existing key — rejected because it would force `parseStoredTasks` to also parse and
  validate the filter, coupling two independently-varying concerns and requiring a migration path
  for data written by `001`/`002` (which have no `filter` field). A flat second key needs no
  migration: it's simply absent until the user picks a filter for the first time.

## Decision: Validate/fall back with a pure `normalizeFilter` function

- **Decision**: Add `normalizeFilter(value)` to `js/tasks.js`: returns `value` unchanged if it is
  exactly `"all"`, `"active"`, or `"completed"`; returns `"all"` for anything else (`null`,
  `undefined`, corrupted string, an old/foreign value).
- **Rationale**: Spec FR-004 requires falling back to "All" for missing/unreadable/unknown values.
  Keeping this as a pure, DOM/storage-independent function (mirroring `filterTasksForDisplay` and
  `sortTasksForDisplay` from `002-todo-filters`) keeps it unit-testable per Constitution II, and
  is the single place this validation rule lives — `js/app.js` just calls it once on load.
- **Alternatives considered**: Inlining the `if`/fallback check directly in `js/app.js` — rejected
  because it would be untestable without a browser/DOM, unlike every other piece of validation
  logic already in this codebase (e.g. `parseStoredTasks`'s priority normalization).

## Decision: Read on load, write on every filter change — no other trigger

- **Decision**: `js/app.js` calls `normalizeFilter(loadFilterRaw())` once at module init to set the
  initial `currentFilter` (replacing the current hardcoded `'all'` default), and calls
  `saveFilterRaw(currentFilter)` inside the existing filter-button click handler, right after
  `currentFilter` is reassigned.
- **Rationale**: Matches spec FR-001/FR-002/FR-005 exactly — remember on every selection, restore
  on load. No additional triggers (e.g. periodic save, save on task mutation) are needed since the
  filter only ever changes via that one click handler.
- **Alternatives considered**: Saving inside `render()` on every call — rejected as unnecessary
  writes (task mutations call `render()` far more often than the filter changes) with no benefit,
  violating Simplicity.
