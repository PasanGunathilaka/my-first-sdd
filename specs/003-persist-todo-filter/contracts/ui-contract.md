# Contract: Filter Persistence Wiring

Internal UI contract between `js/app.js` and `js/storage.js`/`js/tasks.js`. Extends
`specs/002-todo-filters/contracts/ui-contract.md` (the filter click handler, `render()`, and
`renderTaskList` empty-state contracts there are unchanged — this only adds persistence around
them).

| Point | Behavior |
|-------|----------|
| Module init in `js/app.js` | `currentFilter` is now initialized to `normalizeFilter(loadFilterRaw())` instead of the hardcoded `'all'` (spec FR-002, FR-003, FR-004). |
| Filter click handler in `js/app.js` | After setting `currentFilter` to the clicked control's value, also calls `saveFilterRaw(currentFilter)` before/alongside the existing `render()` call (spec FR-001, FR-005). Does not call `persist()` (the task-data save) — filter changes never touch task storage (spec FR-006). |
| Everything else (`render()`, `renderTaskList`, empty-state messages, add/toggle/setDueDate/setPriority/delete handlers) | Unchanged from `specs/002-todo-filters` — they already operate purely on the in-memory `currentFilter`, indifferent to whether it was freshly clicked or restored from storage. |
