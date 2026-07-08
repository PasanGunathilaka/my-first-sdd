# Feature Specification: To-Do List Web App

**Feature Branch**: `001-todo-list-app`

**Created**: 2026-07-06

**Updated**: 2026-07-07 — added due dates and overdue highlighting; added priority levels and priority-based sorting

**Status**: Draft

**Input**: User description: "Build a simple to-do list web app. Users can add tasks, mark them as done, and delete them. Tasks should be saved so they don't disappear on refresh." Amendment 1: "Update the existing to-do spec: add the ability to set a due date on each task and highlight overdue tasks in red." Amendment 2: "Update the existing to-do spec: add a priority level (High, Medium, Low) to each task and sort the list so High priority tasks appear first."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Add a Task (Priority: P1)

A user types a description of something they need to do and adds it to their list so they can track it.

**Why this priority**: Without the ability to add tasks, there is no list and no product. This is the entry point for all other functionality.

**Independent Test**: Can be fully tested by opening the app, entering a task description, submitting it, and verifying it appears in the list.

**Acceptance Scenarios**:

1. **Given** the app is open with an empty task input, **When** the user types a task description and confirms, **Then** the task appears in the list marked as not done.
2. **Given** the task input is empty or contains only whitespace, **When** the user attempts to add it, **Then** the app does not add a blank task and the list remains unchanged.

---

### User Story 2 - Mark a Task as Done (Priority: P1)

A user marks a task as done once they've completed it, so they can see at a glance what's left to do.

**Why this priority**: Tracking completion is the core value of a to-do list; without it the list is just a static text box.

**Independent Test**: Can be fully tested by adding a task, marking it done, and verifying its status visually changes to "done" while remaining in the list.

**Acceptance Scenarios**:

1. **Given** a task exists and is not done, **When** the user marks it done, **Then** the task is visually indicated as complete.
2. **Given** a task is marked done, **When** the user unmarks it, **Then** the task returns to the not-done state.

---

### User Story 3 - Delete a Task (Priority: P2)

A user removes a task they no longer need to track, whether it was completed or added by mistake.

**Why this priority**: Keeps the list relevant and uncluttered, but the list is still usable without it (P1 stories alone deliver value).

**Independent Test**: Can be fully tested by adding a task and then deleting it, verifying it no longer appears in the list.

**Acceptance Scenarios**:

1. **Given** a task exists in the list, **When** the user deletes it, **Then** the task is permanently removed and no longer displayed.

---

### User Story 4 - Tasks Persist Across Refresh (Priority: P1)

A user reloads the page or reopens the app and finds their task list exactly as they left it, including which tasks are done.

**Why this priority**: Explicitly requested by the user; without persistence the app loses all data on every refresh, making it unusable for real tracking.

**Independent Test**: Can be fully tested by adding tasks, marking some done, refreshing the page, and verifying every task and its status is unchanged.

**Acceptance Scenarios**:

1. **Given** a list containing both done and not-done tasks, **When** the user refreshes or reopens the page, **Then** all tasks reappear with their correct description and status.
2. **Given** a task was deleted before a refresh, **When** the page reloads, **Then** the deleted task does not reappear.

---

### User Story 5 - Set a Due Date and See Overdue Tasks (Priority: P2)

A user gives a task a due date so they know when it needs to be done, and the app clearly flags any task that has fallen behind schedule so it stands out from the rest of the list.

**Why this priority**: Adds real scheduling value on top of the core list, but the list is fully usable without it (P1/P2 CRUD stories already deliver value on their own).

**Independent Test**: Can be fully tested by adding a task with a past due date and confirming it is highlighted in red, then confirming a task with a future (or no) due date is not highlighted.

**Acceptance Scenarios**:

1. **Given** a user is adding a new task, **When** they optionally set a due date, **Then** the task is saved and displayed with that due date.
2. **Given** an existing task, **When** the user changes or clears its due date, **Then** the task reflects the new due date (or shows no due date) going forward.
3. **Given** a task has a due date earlier than today and is not marked done, **When** the list is displayed, **Then** the task is visually highlighted in red as overdue.
4. **Given** a task has a due date of today or in the future, **When** the list is displayed, **Then** the task is not highlighted as overdue.
5. **Given** an overdue task is marked done, **When** the list is displayed, **Then** it is no longer highlighted as overdue.
6. **Given** a task has no due date set, **When** the list is displayed, **Then** it is never highlighted as overdue.

---

### User Story 6 - Prioritize Tasks (Priority: P2)

A user assigns an importance level to a task so the most important work is easy to spot, and the list automatically arranges itself with the most important tasks at the top.

**Why this priority**: Adds triage value on top of the core list, but the list is fully usable without it (the CRUD and due-date stories already deliver value on their own).

**Independent Test**: Can be fully tested by adding three tasks in any order with High, Medium, and Low priority set, and confirming the list displays with the High priority task first, then Medium, then Low, regardless of the order they were added in.

**Acceptance Scenarios**:

1. **Given** a user is adding or has added a task, **When** they set its priority to High, Medium, or Low, **Then** the task is saved and displayed with that priority.
2. **Given** a user has not set a task's priority, **When** the task is created, **Then** it defaults to Medium priority.
3. **Given** a list containing tasks of mixed priorities, **When** the list is displayed, **Then** High priority tasks appear before Medium priority tasks, which appear before Low priority tasks.
4. **Given** two tasks share the same priority, **When** the list is displayed, **Then** they appear in the same relative order as before (creation order) among tasks of that priority.
5. **Given** a user changes a task's priority, **When** the list is redisplayed, **Then** the task moves to its new priority group immediately.

---

### Edge Cases

- What happens when the user submits a task with only whitespace or no text? (Must not create a blank task.)
- What happens when the task list is empty? (App should show an empty state rather than an error.)
- What happens when a user adds a very long task description? (App should still display and save it without breaking layout or data.)
- What happens when saved task data is missing or corrupted on load (e.g., first-ever visit)? (App should start with an empty list rather than erroring.)
- What happens when the user deletes the last remaining task? (List returns to the empty state.)
- What happens when a task's due date is exactly today? (Not treated as overdue until the day has fully passed.)
- What happens when a due date is cleared from a previously overdue task? (Highlight is removed immediately.)
- What happens when a done task's due date is in the past? (Not highlighted — completed tasks are never shown as overdue.)
- What happens when all tasks share the same priority? (List order reduces to plain creation order, unaffected by sorting.)
- What happens when a task's priority is changed while it is overdue or done? (Priority sort applies independently — overdue highlighting and done styling are unaffected by priority.)
- What happens to a task saved before this amendment, with no stored priority? (Treated as Medium, the same default used for new tasks.)

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Users MUST be able to add a new task by providing a text description.
- **FR-002**: System MUST reject task submissions that are empty or contain only whitespace.
- **FR-003**: Users MUST be able to mark any task as done.
- **FR-004**: Users MUST be able to unmark a task that was previously marked done, returning it to not-done status.
- **FR-005**: Users MUST be able to delete any task, regardless of its done status.
- **FR-006**: System MUST persist all tasks and their done/not-done status so they remain available after a page refresh or the app is reopened.
- **FR-007**: System MUST display the full current task list, including each task's done/not-done status, whenever the app is loaded.
- **FR-008**: System MUST preserve the order in which tasks were created when displaying the list.
- **FR-009**: System MUST handle an empty or missing saved task list on first load by presenting an empty list rather than an error.
- **FR-010**: Users MUST be able to optionally set a due date when adding a task.
- **FR-011**: Users MUST be able to change or clear a task's due date at any time after it is created.
- **FR-012**: System MUST visually highlight, in red, any task whose due date is earlier than the current date and which is not marked done.
- **FR-013**: System MUST NOT highlight a task as overdue if it has no due date, is marked done, or its due date is today or in the future.
- **FR-014**: System MUST persist each task's due date so it remains available after a page refresh or the app is reopened (extends FR-006).
- **FR-015**: Users MUST be able to set a task's priority to High, Medium, or Low, at creation or at any later time.
- **FR-016**: System MUST default a newly created task's priority to Medium when the user does not explicitly set one.
- **FR-017**: System MUST display the task list sorted with High priority tasks first, then Medium, then Low; tasks sharing the same priority MUST retain their relative creation order (extends FR-008).
- **FR-018**: System MUST persist each task's priority so it remains available, and the list remains correctly sorted, after a page refresh or the app is reopened (extends FR-006).
- **FR-019**: System MUST treat any previously saved task with no stored priority as Medium priority.

### Key Entities

- **Task**: A single to-do item. Key attributes: a text description, a done/not-done status, a creation order/timestamp used to keep the list consistently ordered, an optional due date used to determine whether the task is overdue, and a priority (High, Medium, or Low, defaulting to Medium) that determines display order alongside creation order as a tie-breaker.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A user can add a new task in under 5 seconds from opening the app.
- **SC-002**: 100% of tasks and their done/not-done status remain correct and unchanged after a page refresh.
- **SC-003**: A first-time user can add, complete, and delete a task without instructions, on the first attempt, at least 95% of the time.
- **SC-004**: The saved task list is fully visible within 1 second of the app loading.
- **SC-005**: A user can set a due date on a task in under 5 seconds.
- **SC-006**: 100% of not-done tasks with a past due date are visually highlighted in red immediately whenever the list is displayed, including right after a refresh.
- **SC-007**: A user can set a task's priority in under 5 seconds.
- **SC-008**: 100% of displayed task lists show High priority tasks before Medium, and Medium before Low, immediately upon load or refresh.

## Assumptions

- Single-user use case: no login, accounts, or authentication are required for this version.
- Persistence is local to the user's browser/device; syncing tasks across multiple devices is out of scope for this version.
- Editing/renaming an existing task's text is out of scope for this version — users can delete and re-add instead. Due dates and priority are the exception: both can be set, changed, or cleared/reset at any time (see FR-011, FR-015).
- Due dates are date-only (no specific time of day) for this version.
- "Overdue" is determined by comparing a task's due date to the user's local device date; no timezone conversion or server-side clock is required.
- Priority has exactly three fixed levels (High, Medium, Low); custom or numeric priority scales are out of scope for this version.
- Priority-based sorting applies uniformly across done and not-done tasks; the list is not separately grouped by completion status.
- Categories and reminders remain out of scope for this version.
