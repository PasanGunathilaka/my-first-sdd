# Contract: Filter UI Control

Internal UI contract between `index.html`/`css/styles.css` (markup) and `js/app.js`/`js/ui.js`
(wiring). Not a network/API contract — this app has no backend.

| Element | Behavior |
|---------|----------|
| Three filter controls ("All", "Active", "Completed") in `index.html` | Exactly one is marked active at all times via a CSS class (FR-006). Clicking a control that is already active is a no-op (Edge Cases). |
| Click handler in `js/app.js` | Sets `currentFilter` to the clicked control's value, then calls the existing `render()` (which now also calls `filterTasksForDisplay`), without touching `tasks` or calling `persist()` — filtering never writes to storage (FR-011). |
| `render()` in `js/app.js` / `renderTaskList` in `js/ui.js` | On every render — whether triggered by a filter click or by add/toggle/setDueDate/setPriority/delete — recomputes the visible list as `filterTasksForDisplay(sortTasksForDisplay(tasks), currentFilter)` (or filter-then-sort; order doesn't affect the result) (FR-007, FR-008). |
| Empty state | When the filtered list is empty, `renderTaskList` shows an empty-state message (reusing/extending the existing "No tasks yet" empty-state element) instead of rendering zero `<li>` items silently (FR-010, US3). |
