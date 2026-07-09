# Research: Todo Filters (All / Active / Completed)

No unresolved `NEEDS CLARIFICATION` markers remain in the Technical Context — this feature reuses
the existing stack, storage, and testing setup from `001-todo-list-app` unchanged. The only open
questions were about approach, resolved below.

## Decision: Filter as transient in-memory state, not persisted

- **Decision**: Store the current filter selection (`"all" | "active" | "completed"`) as a
  module-level variable in `js/app.js`, defaulting to `"all"`. It is not written to `localStorage`
  and is not part of the `Task` data model.
- **Rationale**: The spec (Assumptions) treats filter selection as transient UI state that resets
  to "All" on a fresh page load. This avoids coupling a purely visual concern to the persisted task
  schema, keeping `storage.js` and the `Task` shape untouched (Constitution III — Simplicity).
- **Alternatives considered**: Persisting the filter in `localStorage` alongside tasks — rejected
  because the spec does not require it and it would add a second stored concern for no stated user
  benefit; can be added later as a separate, independently-testable change if requested.

## Decision: Filtering as a pure function applied at render time

- **Decision**: Add `filterTasksForDisplay(tasks, filter)` to `js/tasks.js`, mirroring the existing
  `sortTasksForDisplay(tasks)`. `js/app.js`'s `render()` calls filter then sort (or sort then filter
  — order is immaterial since filtering is a predicate over `done` and sorting doesn't change which
  items are present) before passing the result to `renderTaskList`.
- **Rationale**: Matches the codebase's established pattern (Constitution I — Clean Code: no new
  abstraction; Constitution II — Test-First: pure, DOM-independent, unit-testable exactly like
  `sortTasksForDisplay` and `isOverdue`). Guarantees the underlying `tasks` array and its storage
  order are never mutated by filtering (FR-011), since the function returns a new array.
- **Alternatives considered**: Filtering inside `renderTaskList` (`ui.js`) directly — rejected
  because it would make the filter predicate untestable without the DOM, violating Constitution II.

## Decision: Filter control as three buttons/tabs in the existing markup

- **Decision**: Add a small set of three controls (e.g. buttons) labeled "All", "Active",
  "Completed" directly in `index.html`, near the task list, styled in `css/styles.css`. Clicking one
  sets `currentFilter` and re-renders; the active one gets a visual indicator class (FR-006).
- **Rationale**: Consistent with the existing plain-HTML/CSS/JS, no-framework approach; simplest
  control that satisfies FR-001/FR-006/FR-007.
- **Alternatives considered**: A `<select>` dropdown — rejected as slightly less discoverable/one
  click for switching between only three options; either would satisfy the spec, buttons/tabs are
  the more common convention for this exact pattern.
