# Data Model: Todo Filters (All / Active / Completed)

This feature adds no new persisted fields or entities. The `Task` entity and `Task List` storage
order defined in `specs/001-todo-list-app/data-model.md` are unchanged and remain authoritative.

## New Concept: Filter Selection (not persisted)

| Field           | Type                                    | Notes |
|-----------------|------------------------------------------|-------|
| `currentFilter` | `"all" \| "active" \| "completed"`      | In-memory only, held in `js/app.js`. Defaults to `"all"` on every page load (spec Assumptions). Never written to `localStorage`, never part of a `Task`. |

- Not an entity with identity or lifecycle — it is transient UI state, scoped to the current page
  session.
- Reset to `"all"` whenever the page is (re)loaded; not affected by task additions, edits,
  completions, or deletions (FR-002).

### Derived State: Visible Task List

Not stored — computed on every render from the existing `Task List` and `currentFilter`:

- `filter = "all"` → every task (FR-005).
- `filter = "active"` → tasks where `done === false` (FR-003).
- `filter = "completed"` → tasks where `done === true` (FR-004).
- Computation never reorders or mutates the underlying `Task List`; it is a pure filter over the
  existing storage-order array, applied before/alongside the existing `sortTasksForDisplay`
  (FR-011).

### Relationship to Existing Task Lifecycle

```text
[created] --toggleDone--> [done: true] --toggleDone--> [done: false]
```

(unchanged, from `001-todo-list-app`). `currentFilter` only changes which of these states are
rendered — it never triggers or blocks any transition, and every existing transition (add, toggle
done, set due date, set priority, delete) behaves identically regardless of `currentFilter`
(FR-009).
