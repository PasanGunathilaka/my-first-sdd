# Contract: `tasks.js` Core Logic Module

Internal contract between the pure task-logic module and its consumers (the UI/rendering code and
the unit tests). This module has no DOM dependency, per Constitution Principle II (Test-First for
Core Logic) and the research decision to keep core logic independently testable.

| Function                    | Signature                              | Behavior |
|------------------------------|-----------------------------------------|----------|
| `createTask(text)`           | `(string) => Task \| null`             | Trims `text`; returns `null` if empty (FR-002); otherwise returns a new `Task` with a fresh `id`, `done: false`, `createdAt: now`, `dueDate: null`, `priority: "Medium"` (FR-016). |
| `addTask(list, task)`        | `(Task[], Task) => Task[]`             | Returns a new array with `task` appended (FR-001, FR-008 order preserved). |
| `toggleTask(list, id)`       | `(Task[], string) => Task[]`           | Returns a new array with the matching task's `done` flipped (FR-003, FR-004). No-op if `id` not found. |
| `deleteTask(list, id)`       | `(Task[], string) => Task[]`           | Returns a new array with the matching task removed (FR-005). No-op if `id` not found. |
| `parseStoredTasks(raw)`      | `(string \| null) => Task[]`           | Parses raw storage value; returns `[]` on missing/invalid/non-array input (FR-009). Tasks parsed from data written before the due-date amendment have no `dueDate` field; such tasks are treated as `dueDate: null` (never overdue) rather than an error. Tasks written before the priority amendment (or with any invalid `priority` value) have no valid `priority` field; such tasks are treated as `priority: "Medium"` (FR-019). |
| `setDueDate(list, id, dueDate)` | `(Task[], string, string \| null) => Task[]` | Returns a new array with the matching task's `dueDate` set to the given `YYYY-MM-DD` string, or cleared with `null` (FR-010, FR-011). No-op if `id` not found. |
| `isOverdue(task, today)`     | `(Task, string) => boolean`            | `today` is a `YYYY-MM-DD` string, passed in by the caller (never computed internally) so the function stays pure and deterministic. Returns `true` iff `task.dueDate !== null`, `task.done === false`, and `task.dueDate < today` (FR-012, FR-013). |
| `setPriority(list, id, priority)` | `(Task[], string, "High" \| "Medium" \| "Low") => Task[]` | Returns a new array with the matching task's `priority` set to the given level (FR-015). No-op if `id` not found. |
| `sortTasksForDisplay(list)`  | `(Task[]) => Task[]`                   | Returns a **new** array ordered by priority rank (`High` < `Medium` < `Low`), then by `createdAt` ascending within the same priority (FR-017). Does not mutate or reorder `list` itself — for display only; the caller keeps using the unsorted `list` for all mutations and persistence. |

**Contract guarantees**:

- All functions are pure (no mutation of input arrays/objects, no side effects, no direct storage
  or DOM access) — enables unit testing without a browser.
- Order of the array returned by every mutating function (`addTask`, `toggleTask`, `deleteTask`,
  `setDueDate`, `setPriority`) always matches `createdAt` ascending (FR-008) — none of them sort.
  Only `sortTasksForDisplay` reorders, and only in its own return value.
- `isOverdue` never reads the system clock itself; the caller (`js/app.js`) supplies `today`, keeping
  the function trivially unit-testable with fixed dates.
