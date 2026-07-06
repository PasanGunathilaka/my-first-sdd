# Contract: localStorage Schema

The app's only external interface is the browser's `localStorage`.

**Key**: `todo-list.tasks`

**Value**: JSON-serialized array of Task objects (see `../data-model.md`):

```json
[
  { "id": "1a2b3c", "text": "Buy milk", "done": false, "createdAt": 1750000000000 },
  { "id": "4d5e6f", "text": "Walk the dog", "done": true, "createdAt": 1750000005000 }
]
```

## Read Contract

- On load, read the key. If missing, `null`, or not valid JSON, treat as an empty list (`[]`) —
  satisfies FR-009 (no error on missing/corrupted data).
- If parsed value is not an array, treat as an empty list.

## Write Contract

- Every add, toggle, or delete operation writes the full updated array back to the same key,
  JSON-serialized, immediately after the in-memory change (satisfies FR-006).
- Writes are synchronous (`localStorage.setItem`); no batching or debouncing required at this scale
  (Scale/Scope: tens to low hundreds of tasks).
