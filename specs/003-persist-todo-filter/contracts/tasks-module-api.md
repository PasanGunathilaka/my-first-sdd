# Contract: `tasks.js` Addition — `normalizeFilter`

Extends `specs/002-todo-filters/contracts/tasks-module-api.md` (`filterTasksForDisplay`,
`sortTasksForDisplay`, and every function from `specs/001-todo-list-app` are unchanged by this
feature).

| Function | Signature | Behavior |
|----------|-----------|----------|
| `normalizeFilter(value)` | `(unknown) => "all" \| "active" \| "completed"` | Returns `value` unchanged if it is exactly `"all"`, `"active"`, or `"completed"`. Returns `"all"` for anything else, including `null`, `undefined`, any other string, or non-string input (spec FR-003, FR-004). |

**Contract guarantees**:

- Pure function: no side effects, no DOM or storage access — unit-testable exactly like
  `filterTasksForDisplay` and `sortTasksForDisplay`.
- Total function: never throws, always returns one of the three known filter values, regardless of
  input.
- `js/app.js` calls this exactly once per page load (on the value from `loadFilterRaw()`) to seed
  `currentFilter`, so the rest of the app — including `filterTasksForDisplay` and
  `renderTaskList`'s filter-aware empty state (`specs/002-todo-filters/contracts/ui-contract.md`)
  — always operates on an already-normalized filter value and needs no changes.
