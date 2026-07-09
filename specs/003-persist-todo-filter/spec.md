# Feature Specification: Persist Selected Todo Filter Across Refresh

**Feature Branch**: `003-persist-todo-filter`

**Created**: 2026-07-09

**Status**: Draft

**Input**: User description: "Client change request linked to existing specs/002-todo-filters: remember the selected todo filter after page refresh. If the user selected All, Active, or Completed, refreshing the browser should keep the same selected filter. Do not modify the approved original spec in specs/001-todo-list-app. Treat this as a new delta/enhancement spec."

## Relationship to Prior Specs

This is a **delta/enhancement spec** on top of `specs/002-todo-filters` (which added the All /
Active / Completed filter as transient, non-persisted UI state that always resets to "All" on
load). This spec supersedes only that one assumption — everything else in `002-todo-filters`
(filter behavior, live-update-on-task-change behavior, empty-state messaging) is unchanged and
still applies. `specs/001-todo-list-app` (the original to-do app spec: add, edit, complete,
delete, due dates, priority, persistence of task data) is **not modified** by this spec.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Filter selection survives a page refresh (Priority: P1)

A user selects "Active" (or "Completed") to focus on a subset of their tasks, then refreshes the
browser (or closes and reopens the tab) — they expect to see the same filter still applied, not
be dropped back to "All", so they don't have to reselect it every time.

**Why this priority**: This is the entire value of the client's request. Without it, there is
nothing to ship.

**Independent Test**: Can be fully tested by selecting "Active", refreshing the page, and
confirming "Active" is still selected and the task list still shows only active tasks. Repeat for
"Completed" and for "All".

**Acceptance Scenarios**:

1. **Given** the user has selected "Active", **When** the page is refreshed, **Then** "Active" is
   shown as the selected filter and only active tasks are displayed.
2. **Given** the user has selected "Completed", **When** the page is refreshed, **Then**
   "Completed" is shown as the selected filter and only completed tasks are displayed.
3. **Given** the user has selected "All" (including a user who has never changed the filter),
   **When** the page is refreshed, **Then** "All" is shown as the selected filter and every task
   is displayed — this is unchanged from today's behavior.
4. **Given** a brand-new visitor who has never selected a filter before, **When** they load the
   app for the first time, **Then** "All" is the selected filter (no stored preference yet).

---

### User Story 2 - Remembered filter still behaves like a live filter (Priority: P2)

After a refresh restores a previously selected filter (e.g. "Active"), the user keeps adding,
completing, editing, and deleting tasks, and expects the restored filter to keep behaving exactly
like it did before the refresh — updating immediately as tasks change.

**Why this priority**: Restoring the filter selection alone isn't useful if the restored view
then behaves inconsistently; this confirms the remembered filter is a first-class filter, not a
one-time display quirk.

**Independent Test**: Refresh with "Active" restored, then add a task, complete a visible task,
and delete a task — confirm the view updates live exactly as it did in `002-todo-filters`,
without needing to reselect the filter.

**Acceptance Scenarios**:

1. **Given** "Active" was restored after a refresh, **When** the user completes a visible task,
   **Then** it disappears from the view immediately (same behavior as before the refresh).
2. **Given** "Completed" was restored after a refresh, **When** the user adds a new task,
   **Then** the view is unaffected by the new (incomplete) task, exactly as before the refresh.
3. **Given** any filter was restored after a refresh, **When** the last task matching that filter
   is deleted or changes state, **Then** the existing empty-state message for that filter is
   shown, exactly as specified in `002-todo-filters`.

---

### Edge Cases

- What happens if the stored filter value is corrupted, missing, or not one of the three known
  values (e.g. cleared/edited storage, an older version's data)? The app MUST fall back to "All"
  rather than error or show a blank filter state.
- What happens when a user has multiple tabs or windows of the app open and changes the filter in
  one? Only the tab where the change happened needs to update immediately; other open tabs picking
  up the change without their own refresh is out of scope for this spec (see Assumptions).
- Does clearing or deleting all tasks affect the remembered filter? No — the remembered filter is
  independent of task data; an empty task list under a restored "Completed" filter still shows the
  filter-specific empty state from `002-todo-filters`.
- This spec does not change what happens across different browsers or devices for the same user —
  the remembered filter is scoped the same way existing task data already is (see Assumptions).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST remember the user's most recently selected filter ("All", "Active", or
  "Completed") so it survives a page refresh.
- **FR-002**: On page load, system MUST restore the remembered filter and display it as the
  selected filter, applying it to the task list exactly as if the user had just clicked it.
- **FR-003**: If no filter has been remembered yet (first-ever visit), system MUST default to
  "All", matching existing behavior from `002-todo-filters`.
- **FR-004**: If the remembered value is missing, unreadable, or not one of the three known filter
  values, system MUST fall back to "All" rather than erroring or leaving the filter unset.
- **FR-005**: System MUST update the remembered filter every time the user selects a different
  filter, so the next refresh restores the latest choice.
- **FR-006**: Restoring a remembered filter MUST NOT alter stored task data, task order, or any
  task's fields — consistent with FR-011 in `002-todo-filters`.
- **FR-007**: All filtering, live-update, and empty-state behavior defined in `002-todo-filters`
  MUST continue to work identically regardless of whether the current filter came from a fresh
  selection or from a restored value.

### Key Entities

- **Remembered Filter Preference**: A single stored value representing the last filter the user
  selected ("all", "active", or "completed"). Scoped the same way as existing task data (see
  Assumptions). Superseded every time the user picks a different filter. Distinct from the `Task`
  entity — it has no relationship to individual tasks.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A user who selects a filter and refreshes the page sees the same filter still
  selected 100% of the time (excluding the corrupted/missing-data fallback case in FR-004).
- **SC-002**: Users no longer need to reselect their preferred filter after every page reload —
  zero extra clicks required to restore the last-used filter.
- **SC-003**: All existing `002-todo-filters` behavior (filtering, live updates, empty states) and
  all existing `001-todo-list-app` behavior (add/edit/complete/delete, due dates, priority,
  persistence) continue to pass their own acceptance scenarios unchanged.

## Assumptions

- The remembered filter is stored using the same persistence boundary as the existing task data
  (i.e., scoped per browser/device, not per user account — there is no user account system in this
  app). It does not sync across different browsers or devices.
- "Remembered" means the app's own stored preference is the sole source of truth on load; this
  spec does not add any URL parameter, query string, or server-side storage for the filter.
- No expiry is required for the remembered filter — it persists indefinitely until the user picks
  a different filter or clears their browser data, consistent with how existing task data already
  behaves.
- This spec does not introduce cross-tab/window live sync of filter changes; each tab reads the
  remembered filter on its own load only.
