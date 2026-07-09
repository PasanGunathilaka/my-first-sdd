# Data Model: Persist Selected Todo Filter Across Refresh

This feature adds no new fields to the `Task` entity and does not change the existing task-data
storage schema (`specs/001-todo-list-app/data-model.md`,
`specs/001-todo-list-app/contracts/storage-schema.md` remain authoritative and unmodified). It
extends the "Filter Selection" concept introduced in `specs/002-todo-filters/data-model.md` from
transient, in-memory-only state to a persisted preference.

## Entity: Remembered Filter Preference

| Field    | Type                                     | Notes |
|----------|-------------------------------------------|-------|
| (value)  | `"all" \| "active" \| "completed"`      | Stored as a single raw string under its own `localStorage` key (see `contracts/storage-schema.md`). No wrapper object, no other fields — this is not a record with an id or lifecycle, just one remembered choice. |

- Not related to `Task` — no foreign key, no cascade on task add/edit/complete/delete (spec FR-006).
- Superseded (overwritten) every time the user selects a different filter (spec FR-005); never
  appended to or historized.
- Read once per page load to seed `currentFilter` (see `specs/002-todo-filters/data-model.md` for
  the `currentFilter` in-memory variable, which this feature now seeds from storage instead of
  always defaulting to `"all"`).

### Validation Rule

- On read: the raw stored value MUST be normalized to exactly one of `"all"`, `"active"`, or
  `"completed"`; any other value (missing key, `null`, corrupted string, a value from a future
  version) normalizes to `"all"` (spec FR-003, FR-004). This mirrors the existing normalization
  pattern for `Task.priority` in `parseStoredTasks` (`specs/001-todo-list-app/data-model.md`).

### Relationship to Existing Concepts

```text
Task List (specs/001-todo-list-app)      — unchanged, own storage key, own lifecycle
Filter Selection (specs/002-todo-filters) — was: in-memory only, resets to "all" on load
                                           — now: seeded from Remembered Filter Preference on load,
                                             written back to it on every change
```

No other derived state, entity, or lifecycle changes. The "Visible Task List" derivation
(`specs/002-todo-filters/data-model.md`) is unaffected — it still computes from `Task List` +
whatever `currentFilter` currently is, regardless of whether that value came from a fresh click or
a restored preference.
