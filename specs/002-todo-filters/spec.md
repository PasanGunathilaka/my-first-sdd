# Feature Specification: Todo Filters (All / Active / Completed)

**Feature Branch**: `002-todo-filters`

**Created**: 2026-07-09

**Status**: Draft

**Input**: User description: "Add filters to the todo app: All, Active, Completed. Existing add, edit, complete, and delete behavior must not break."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Filter tasks by completion state (Priority: P1)

A user working through their task list wants to narrow the visible list to only tasks they still need to do, or only tasks they've finished, so they can focus without scrolling past irrelevant items.

**Why this priority**: This is the entire value of the feature. Without it, there is nothing to ship.

**Independent Test**: Can be fully tested by creating a mix of active and completed tasks, selecting "Active" and "Completed" in turn, and confirming the visible list matches each state.

**Acceptance Scenarios**:

1. **Given** a list containing both active and completed tasks, **When** the user selects "Active", **Then** only incomplete tasks are shown.
2. **Given** a list containing both active and completed tasks, **When** the user selects "Completed", **Then** only completed tasks are shown.
3. **Given** any filter is selected, **When** the user selects "All", **Then** every task is shown regardless of completion state.
4. **Given** the app is freshly loaded with no prior filter interaction, **When** the task list renders, **Then** "All" is the active filter and every task is shown.

---

### User Story 2 - Filter state stays consistent as tasks change (Priority: P2)

While a filter is active, the user keeps adding, editing, completing, and deleting tasks, and expects the filtered view to update immediately to reflect only tasks matching the current filter.

**Why this priority**: Filtering is only useful if it stays correct through normal use; a filter that goes stale after the first edit would undermine trust in the whole feature.

**Independent Test**: Can be fully tested by selecting "Active", then adding a new task, completing an existing task, and deleting a task, and confirming the visible list updates correctly after each action without needing to re-select the filter.

**Acceptance Scenarios**:

1. **Given** the "Active" filter is selected, **When** the user marks a visible task as completed, **Then** that task disappears from the current view immediately.
2. **Given** the "Completed" filter is selected, **When** the user un-marks a completed task, **Then** that task disappears from the current view immediately.
3. **Given** the "Active" filter is selected, **When** the user adds a new task, **Then** the new task appears in the view immediately (since new tasks are incomplete by default).
4. **Given** any filter is selected, **When** the user deletes a task that matches the current filter, **Then** it is removed from the view immediately.
5. **Given** any filter is selected, **When** the user edits a task's text or other details without changing its completion state, **Then** the task remains visible or hidden per the active filter, unchanged by the edit.

---

### User Story 3 - Filter reflects an empty result clearly (Priority: P3)

A user selects "Active" or "Completed" when no tasks match that state and wants to see a clear indication that the list is empty for that filter, rather than a blank or confusing screen.

**Why this priority**: Improves clarity and confidence in the feature but the app remains usable without it, since an empty list is not a functional blocker.

**Independent Test**: Can be fully tested by selecting "Completed" when no tasks are completed and confirming an empty-state message appears instead of a blank list.

**Acceptance Scenarios**:

1. **Given** no tasks are completed, **When** the user selects "Completed", **Then** the task list area shows an empty-state message and no task items.
2. **Given** all tasks are completed, **When** the user selects "Active", **Then** the task list area shows an empty-state message and no task items.

---

### Edge Cases

- What happens when the currently selected filter is "Active" or "Completed" and the last matching task is removed (deleted or its state changed)? The view must show the empty state described in User Story 3, not an error or stale item.
- What happens when there are zero tasks in the app at all (new user)? "All" (and any filter) should show the existing empty/no-tasks state used today.
- Selecting the filter that is already active (e.g., clicking "All" while "All" is selected) must be a no-op that leaves the view unchanged.
- Filtering must not alter task data, order of underlying storage, or any task's completion state, due date, priority, or text — it only changes what is displayed.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide three mutually exclusive filter options: "All", "Active", and "Completed".
- **FR-002**: System MUST default to the "All" filter when the app is loaded, showing every task.
- **FR-003**: When "Active" is selected, system MUST display only tasks that are not marked completed.
- **FR-004**: When "Completed" is selected, system MUST display only tasks that are marked completed.
- **FR-005**: When "All" is selected, system MUST display every task regardless of completion state.
- **FR-006**: System MUST visually indicate which filter is currently selected.
- **FR-007**: System MUST update the visible task list immediately whenever the selected filter changes, without requiring a page reload.
- **FR-008**: System MUST re-evaluate the current filter and update the visible list immediately whenever a task is added, edited, completed, un-completed, or deleted.
- **FR-009**: System MUST preserve existing add, edit, complete/un-complete, and delete behavior exactly as before this feature — filtering only changes which tasks are displayed, not how these actions work or what data they change.
- **FR-010**: System MUST display a clear empty-state indication when the current filter matches zero tasks.
- **FR-011**: System MUST NOT alter stored task data (text, due date, priority, completion state, or order) as a result of applying or switching a filter.

### Key Entities

- **Task**: An existing entity (text, due date, priority, completion state) whose completion state determines whether it matches the "Active" or "Completed" filter. This feature adds no new persisted fields to Task.
- **Filter Selection**: The currently active view filter ("All", "Active", or "Completed"). Transient UI state, not persisted with task data unless otherwise decided during planning.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can switch between All, Active, and Completed views in a single interaction (one click/tap) each time.
- **SC-002**: 100% of add, edit, complete, and delete actions continue to work exactly as before, regardless of which filter is active.
- **SC-003**: The visible task list always matches the selected filter's definition with zero stale or mismatched items after any task change.
- **SC-004**: Users encountering a filter with no matching tasks immediately understand the list is intentionally empty, not broken.

## Assumptions

- Filter selection is client-side, transient UI state that resets to "All" on a fresh page load; it does not need to be remembered across browser sessions unless product direction changes.
- "Completed" means the task's existing completion flag is true; there is no separate archival or soft-delete state to account for.
- The filter applies only to the main task list view; no separate counts (e.g., "3 active") are required unless added later.
- Existing task storage/persistence mechanism is unchanged by this feature.
