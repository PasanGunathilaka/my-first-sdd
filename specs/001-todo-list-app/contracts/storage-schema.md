# Contract: localStorage Schema

The app's only external interface is the browser's `localStorage`.

**Key**: `todo-list.tasks`

**Value**: JSON-serialized array of Task objects (see `../data-model.md`):

```json
[
  { "id": "1a2b3c", "text": "Buy milk", "done": false, "createdAt": 1750000000000, "dueDate": "2026-07-10", "priority": "High" },
  { "id": "4d5e6f", "text": "Walk the dog", "done": true, "createdAt": 1750000005000, "dueDate": null, "priority": "Medium" }
]
```

`dueDate` is either a `YYYY-MM-DD` string or `null` (FR-010, FR-011). `priority` is one of
`"High"`, `"Medium"`, `"Low"` (FR-015). Tasks written before the respective amendment have no
`dueDate` and/or `priority` field at all; the read contract below treats a missing `dueDate` the
same as `null`, and a missing or invalid `priority` the same as `"Medium"` (FR-019).

Storage order is always creation order (`createdAt` ascending) — priority never changes where a
task sits in this array; only the on-screen display order is affected (see `data-model.md`).

## Read Contract

- On load, read the key. If missing, `null`, or not valid JSON, treat as an empty list (`[]`) —
  satisfies FR-009 (no error on missing/corrupted data).
- If parsed value is not an array, treat as an empty list.

## Write Contract

- Every add, toggle, delete, due-date change, or priority change writes the full updated array back
  to the same key, JSON-serialized, immediately after the in-memory change (satisfies FR-006,
  FR-014, FR-018). The array is always written in storage (creation) order — never in the sorted
  display order.
- Writes are synchronous (`localStorage.setItem`); no batching or debouncing required at this scale
  (Scale/Scope: tens to low hundreds of tasks).
