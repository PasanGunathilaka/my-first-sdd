# Contract: `localStorage` Addition — Remembered Filter

Extends `specs/001-todo-list-app/contracts/storage-schema.md` (the existing task-data key and
schema are unchanged by this feature).

| Key | Value | Notes |
|-----|-------|-------|
| `todo-list.filter` | Raw string: `"all"`, `"active"`, or `"completed"` | New key, separate from `todo-list.tasks`. Absent until the user selects a filter for the first time. Written every time the filter changes (spec FR-005); read once on page load (spec FR-002). |

**Contract guarantees**:

- Reading this key never touches or parses the `todo-list.tasks` key, and vice versa — the two are
  fully independent storage entries (spec FR-006).
- Any value read from this key that is not exactly `"all"`, `"active"`, or `"completed"` (missing,
  `null`, corrupted, or from an unrelated/future format) MUST be treated as `"all"` by the caller
  (see `tasks-module-api.md`'s `normalizeFilter`) — this key is never a source of errors.
- Writing to this key MUST NOT be attempted with any value other than the three known filters —
  callers only ever pass the value the user just clicked.
