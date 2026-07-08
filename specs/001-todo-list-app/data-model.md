# Data Model: To-Do List Web App

## Entity: Task

Represents a single to-do item.

| Field       | Type              | Notes                                                                 |
|-------------|-------------------|------------------------------------------------------------------------|
| `id`        | string            | Unique identifier, generated when the task is created (e.g. timestamp + random suffix). Immutable. |
| `text`      | string            | The task description. Trimmed; MUST be non-empty (FR-002).           |
| `done`      | boolean           | `false` when created; toggled by FR-003/FR-004.                      |
| `createdAt` | number (epoch ms) | Set on creation; used to preserve creation order (FR-008).           |
| `dueDate`   | string (ISO `YYYY-MM-DD`) or `null` | Optional. `null` when not set (FR-010, FR-011). Date-only, no time-of-day (spec Assumptions). |
| `priority`  | `"High"` \| `"Medium"` \| `"Low"` | Defaults to `"Medium"` when not explicitly set (FR-016). Determines display order (FR-017). |

### Validation Rules

- `text`: reject (do not create/update) if empty after trimming whitespace (FR-002, Edge Cases).
- `id`: must be unique within the stored list.
- `dueDate`: either `null` or a valid `YYYY-MM-DD` string; no other validation (any date, past or future, is acceptable — FR-010, FR-011).
- `priority`: must be one of exactly `"High"`, `"Medium"`, `"Low"` (spec Assumptions: no custom/numeric scale). Any other or missing value is treated as `"Medium"` (FR-019).

### Derived State: Overdue

Not a stored field — computed on read from `dueDate`, `done`, and the current date (see
`contracts/tasks-module-api.md` `isOverdue`):

- Overdue **iff** `dueDate` is not `null`, `done` is `false`, and `dueDate` is earlier than today (FR-012).
- Never overdue if `dueDate` is `null`, `done` is `true`, or `dueDate` is today or later (FR-013).
- Unaffected by `priority` (spec Assumptions: sort and overdue highlighting are independent concerns).

### State Transitions

```text
[created] --toggleDone--> [done: true] --toggleDone--> [done: false]
[created | done: true | done: false] --setDueDate/clearDueDate--> [dueDate updated] (any state, reversible, FR-011)
[created | done: true | done: false] --setPriority--> [priority updated] (any state, reversible, FR-015)
[created | done: true | done: false] --delete--> [removed] (terminal, no further transitions)
```

- A task starts with `done: false`, `dueDate: null`, and `priority: "Medium"`.
- `toggleDone` flips `done` and is reversible (FR-004).
- `setDueDate`/`clearDueDate` update `dueDate` and are reversible at any time, independent of `done` (FR-011).
- `setPriority` updates `priority` to one of the three levels and is reversible at any time, independent of `done`/`dueDate` (FR-015).
- `delete` removes the task permanently; there is no undo (matches FR-005, no restore requirement in spec).

## Collection: Task List

- **Storage order**: an ordered array of `Task` objects, ordered by `createdAt` ascending (FR-008).
  This is the order held in memory and written to `localStorage` — `addTask`/`toggleTask`/
  `deleteTask`/`setDueDate`/`setPriority` never reorder it.
- **Display order**: derived from storage order by `sortTasksForDisplay` (see
  `contracts/tasks-module-api.md`) — grouped `priority` High, then Medium, then Low; within each
  group, storage order (i.e. `createdAt` ascending) is preserved as the tie-break (FR-017).
  Computed fresh on every render; never persisted.
- Persisted as a whole under a single `localStorage` key (see `contracts/storage-schema.md`), in
  storage order.
- Empty array is a valid state (Edge Cases: empty list, first-ever visit — FR-009).
