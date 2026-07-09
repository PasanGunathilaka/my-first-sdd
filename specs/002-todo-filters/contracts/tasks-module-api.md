# Contract: `tasks.js` Addition — `filterTasksForDisplay`

Extends the existing contract in `specs/001-todo-list-app/contracts/tasks-module-api.md` (all
prior functions — `createTask`, `addTask`, `toggleTask`, `deleteTask`, `parseStoredTasks`,
`setDueDate`, `isOverdue`, `setPriority`, `sortTasksForDisplay` — are unchanged by this feature).

| Function | Signature | Behavior |
|----------|-----------|----------|
| `filterTasksForDisplay(list, filter)` | `(Task[], "all" \| "active" \| "completed") => Task[]` | Returns a **new** array containing only the tasks matching `filter`: `"all"` → every task unchanged (FR-005); `"active"` → tasks where `done === false` (FR-003); `"completed"` → tasks where `done === true` (FR-004). Does not mutate or reorder `list` (FR-011) — order of matching tasks is preserved from the input array. |

**Contract guarantees**:

- Pure function: no mutation of the input array/objects, no side effects, no DOM or storage access
  — unit-testable exactly like `sortTasksForDisplay` and `isOverdue`.
- Given an unrecognized filter value, behaves as `"all"` (fail-open to showing everything, since
  the UI only ever passes one of the three known values — defensive default, not a spec
  requirement).
- Composable with `sortTasksForDisplay`: callers apply both (in either order) to get the final
  displayed list; neither function's guarantees are affected by the other.
