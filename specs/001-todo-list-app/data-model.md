# Data Model: To-Do List Web App

## Entity: Task

Represents a single to-do item.

| Field       | Type              | Notes                                                                 |
|-------------|-------------------|------------------------------------------------------------------------|
| `id`        | string            | Unique identifier, generated when the task is created (e.g. timestamp + random suffix). Immutable. |
| `text`      | string            | The task description. Trimmed; MUST be non-empty (FR-002).           |
| `done`      | boolean           | `false` when created; toggled by FR-003/FR-004.                      |
| `createdAt` | number (epoch ms) | Set on creation; used to preserve creation order (FR-008).           |

### Validation Rules

- `text`: reject (do not create/update) if empty after trimming whitespace (FR-002, Edge Cases).
- `id`: must be unique within the stored list.

### State Transitions

```text
[created] --toggleDone--> [done: true] --toggleDone--> [done: false]
[created | done: true | done: false] --delete--> [removed] (terminal, no further transitions)
```

- A task starts with `done: false`.
- `toggleDone` flips `done` and is reversible (FR-004).
- `delete` removes the task permanently; there is no undo (matches FR-005, no restore requirement in spec).

## Collection: Task List

- An ordered array of `Task` objects, ordered by `createdAt` ascending (FR-008).
- Persisted as a whole under a single `localStorage` key (see `contracts/storage-schema.md`).
- Empty array is a valid state (Edge Cases: empty list, first-ever visit — FR-009).
