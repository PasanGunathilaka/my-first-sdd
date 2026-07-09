import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  createTask,
  addTask,
  toggleTask,
  deleteTask,
  parseStoredTasks,
  setDueDate,
  isOverdue,
  setPriority,
  sortTasksForDisplay,
  filterTasksForDisplay,
  normalizeFilter,
} from '../js/tasks.js';

test('createTask returns a not-done task for valid text', () => {
  const task = createTask('Buy milk');
  assert.equal(task.text, 'Buy milk');
  assert.equal(task.done, false);
  assert.ok(task.id);
  assert.equal(typeof task.createdAt, 'number');
});

test('createTask trims surrounding whitespace', () => {
  const task = createTask('  Buy milk  ');
  assert.equal(task.text, 'Buy milk');
});

test('createTask returns null for empty text', () => {
  assert.equal(createTask(''), null);
});

test('createTask returns null for whitespace-only text', () => {
  assert.equal(createTask('   '), null);
});

test('addTask appends the task and preserves existing order', () => {
  const first = createTask('First');
  const second = createTask('Second');
  const afterFirst = addTask([], first);
  const afterSecond = addTask(afterFirst, second);
  assert.deepEqual(afterSecond, [first, second]);
});

test('addTask does not mutate the input array', () => {
  const list = [];
  const task = createTask('Buy milk');
  addTask(list, task);
  assert.deepEqual(list, []);
});

test('toggleTask flips done for the matching task', () => {
  const task = createTask('Buy milk');
  const list = [task];
  const toggledOn = toggleTask(list, task.id);
  assert.equal(toggledOn[0].done, true);
  const toggledOff = toggleTask(toggledOn, task.id);
  assert.equal(toggledOff[0].done, false);
});

test('toggleTask is a no-op for an unknown id', () => {
  const task = createTask('Buy milk');
  const list = [task];
  const result = toggleTask(list, 'unknown-id');
  assert.deepEqual(result, list);
});

test('toggleTask does not mutate the input array or task', () => {
  const task = createTask('Buy milk');
  const list = [task];
  toggleTask(list, task.id);
  assert.equal(list[0].done, false);
  assert.equal(task.done, false);
});

test('toggleTask preserves order', () => {
  const first = createTask('First');
  const second = createTask('Second');
  const list = [first, second];
  const result = toggleTask(list, second.id);
  assert.deepEqual(result.map((t) => t.id), [first.id, second.id]);
});

test('deleteTask removes the matching task', () => {
  const task = createTask('Buy milk');
  const result = deleteTask([task], task.id);
  assert.deepEqual(result, []);
});

test('deleteTask is a no-op for an unknown id', () => {
  const task = createTask('Buy milk');
  const list = [task];
  const result = deleteTask(list, 'unknown-id');
  assert.deepEqual(result, list);
});

test('deleteTask does not mutate the input array', () => {
  const task = createTask('Buy milk');
  const list = [task];
  deleteTask(list, task.id);
  assert.deepEqual(list, [task]);
});

test('deleteTask preserves order of remaining tasks', () => {
  const first = createTask('First');
  const second = createTask('Second');
  const third = createTask('Third');
  const result = deleteTask([first, second, third], second.id);
  assert.deepEqual(result.map((t) => t.id), [first.id, third.id]);
});

test('parseStoredTasks returns the equivalent array for valid JSON', () => {
  const task = createTask('Buy milk');
  const raw = JSON.stringify([task]);
  assert.deepEqual(parseStoredTasks(raw), [task]);
});

test('parseStoredTasks returns [] for null', () => {
  assert.deepEqual(parseStoredTasks(null), []);
});

test('parseStoredTasks returns [] for invalid JSON', () => {
  assert.deepEqual(parseStoredTasks('not json'), []);
});

test('parseStoredTasks returns [] for a non-array JSON value', () => {
  assert.deepEqual(parseStoredTasks('{"not":"an array"}'), []);
});

test('createTask starts with a null dueDate', () => {
  const task = createTask('Buy milk');
  assert.equal(task.dueDate, null);
});

test('setDueDate sets dueDate on the matching task', () => {
  const task = createTask('Buy milk');
  const result = setDueDate([task], task.id, '2026-07-10');
  assert.equal(result[0].dueDate, '2026-07-10');
});

test('setDueDate clears dueDate when passed null', () => {
  const task = createTask('Buy milk');
  const withDate = setDueDate([task], task.id, '2026-07-10');
  const cleared = setDueDate(withDate, task.id, null);
  assert.equal(cleared[0].dueDate, null);
});

test('setDueDate is a no-op for an unknown id', () => {
  const task = createTask('Buy milk');
  const list = [task];
  const result = setDueDate(list, 'unknown-id', '2026-07-10');
  assert.deepEqual(result, list);
});

test('setDueDate does not mutate the input array or task', () => {
  const task = createTask('Buy milk');
  const list = [task];
  setDueDate(list, task.id, '2026-07-10');
  assert.equal(list[0].dueDate, null);
  assert.equal(task.dueDate, null);
});

test('setDueDate preserves order', () => {
  const first = createTask('First');
  const second = createTask('Second');
  const list = [first, second];
  const result = setDueDate(list, second.id, '2026-07-10');
  assert.deepEqual(result.map((t) => t.id), [first.id, second.id]);
});

test('isOverdue is true for a not-done task with a past due date', () => {
  const task = { ...createTask('Buy milk'), dueDate: '2026-07-01' };
  assert.equal(isOverdue(task, '2026-07-07'), true);
});

test('isOverdue is false when dueDate is null', () => {
  const task = createTask('Buy milk');
  assert.equal(isOverdue(task, '2026-07-07'), false);
});

test('isOverdue is false when the task is done, even with a past due date', () => {
  const task = { ...createTask('Buy milk'), dueDate: '2026-07-01', done: true };
  assert.equal(isOverdue(task, '2026-07-07'), false);
});

test('isOverdue is false when dueDate is exactly today', () => {
  const task = { ...createTask('Buy milk'), dueDate: '2026-07-07' };
  assert.equal(isOverdue(task, '2026-07-07'), false);
});

test('isOverdue is false when dueDate is in the future', () => {
  const task = { ...createTask('Buy milk'), dueDate: '2026-07-10' };
  assert.equal(isOverdue(task, '2026-07-07'), false);
});

test('createTask defaults priority to Medium', () => {
  const task = createTask('Buy milk');
  assert.equal(task.priority, 'Medium');
});

test('setPriority sets priority on the matching task', () => {
  const task = createTask('Buy milk');
  const result = setPriority([task], task.id, 'High');
  assert.equal(result[0].priority, 'High');
});

test('setPriority is a no-op for an unknown id', () => {
  const task = createTask('Buy milk');
  const list = [task];
  const result = setPriority(list, 'unknown-id', 'High');
  assert.deepEqual(result, list);
});

test('setPriority does not mutate the input array or task', () => {
  const task = createTask('Buy milk');
  const list = [task];
  setPriority(list, task.id, 'High');
  assert.equal(list[0].priority, 'Medium');
  assert.equal(task.priority, 'Medium');
});

test('setPriority preserves order', () => {
  const first = createTask('First');
  const second = createTask('Second');
  const list = [first, second];
  const result = setPriority(list, second.id, 'High');
  assert.deepEqual(result.map((t) => t.id), [first.id, second.id]);
});

test('sortTasksForDisplay orders High before Medium before Low', () => {
  const low = { ...createTask('Low task'), priority: 'Low' };
  const high = { ...createTask('High task'), priority: 'High' };
  const medium = { ...createTask('Medium task'), priority: 'Medium' };
  const result = sortTasksForDisplay([low, high, medium]);
  assert.deepEqual(result.map((t) => t.priority), ['High', 'Medium', 'Low']);
});

test('sortTasksForDisplay preserves createdAt order within the same priority', () => {
  const first = { ...createTask('First'), priority: 'High', createdAt: 1 };
  const second = { ...createTask('Second'), priority: 'High', createdAt: 2 };
  const result = sortTasksForDisplay([second, first]);
  assert.deepEqual(result.map((t) => t.text), ['First', 'Second']);
});

test('sortTasksForDisplay does not mutate the input array', () => {
  const low = { ...createTask('Low task'), priority: 'Low' };
  const high = { ...createTask('High task'), priority: 'High' };
  const list = [low, high];
  sortTasksForDisplay(list);
  assert.deepEqual(list, [low, high]);
});

test('sortTasksForDisplay leaves order unchanged when all tasks share the same priority', () => {
  const first = createTask('First');
  const second = createTask('Second');
  const third = createTask('Third');
  const result = sortTasksForDisplay([first, second, third]);
  assert.deepEqual(result.map((t) => t.text), ['First', 'Second', 'Third']);
});

test('parseStoredTasks normalizes a missing priority field to Medium', () => {
  const raw = JSON.stringify([{ id: '1', text: 'Buy milk', done: false, createdAt: 1, dueDate: null }]);
  assert.equal(parseStoredTasks(raw)[0].priority, 'Medium');
});

test('parseStoredTasks normalizes an invalid priority value to Medium', () => {
  const raw = JSON.stringify([{ id: '1', text: 'Buy milk', done: false, createdAt: 1, dueDate: null, priority: 'Urgent' }]);
  assert.equal(parseStoredTasks(raw)[0].priority, 'Medium');
});

test('addTask, toggleTask, deleteTask, and setDueDate remain unaffected by priority sorting', () => {
  const first = createTask('First');
  const second = createTask('Second');
  let list = addTask(addTask([], first), second);
  list = toggleTask(list, first.id);
  list = setDueDate(list, second.id, '2026-07-10');
  const afterDelete = deleteTask(list, first.id);
  assert.deepEqual(list.map((t) => t.id), [first.id, second.id]);
  assert.deepEqual(afterDelete.map((t) => t.id), [second.id]);
});

test('filterTasksForDisplay returns every task unchanged for "all"', () => {
  const active = createTask('Active task');
  const done = { ...createTask('Done task'), done: true };
  const result = filterTasksForDisplay([active, done], 'all');
  assert.deepEqual(result, [active, done]);
});

test('filterTasksForDisplay returns only not-done tasks for "active"', () => {
  const active = createTask('Active task');
  const done = { ...createTask('Done task'), done: true };
  const result = filterTasksForDisplay([active, done], 'active');
  assert.deepEqual(result, [active]);
});

test('filterTasksForDisplay returns only done tasks for "completed"', () => {
  const active = createTask('Active task');
  const done = { ...createTask('Done task'), done: true };
  const result = filterTasksForDisplay([active, done], 'completed');
  assert.deepEqual(result, [done]);
});

test('filterTasksForDisplay returns [] for an empty list regardless of filter', () => {
  assert.deepEqual(filterTasksForDisplay([], 'all'), []);
  assert.deepEqual(filterTasksForDisplay([], 'active'), []);
  assert.deepEqual(filterTasksForDisplay([], 'completed'), []);
});

test('filterTasksForDisplay preserves the relative order of matching tasks', () => {
  const first = { ...createTask('First'), done: true };
  const second = createTask('Second');
  const third = { ...createTask('Third'), done: true };
  const result = filterTasksForDisplay([first, second, third], 'completed');
  assert.deepEqual(result.map((t) => t.text), ['First', 'Third']);
});

test('filterTasksForDisplay does not mutate the input array', () => {
  const active = createTask('Active task');
  const done = { ...createTask('Done task'), done: true };
  const list = [active, done];
  filterTasksForDisplay(list, 'active');
  assert.deepEqual(list, [active, done]);
});

test('filterTasksForDisplay returns a new array, not the same reference', () => {
  const list = [createTask('Task')];
  const result = filterTasksForDisplay(list, 'all');
  assert.notStrictEqual(result, list);
});

test('normalizeFilter passes through each known filter value unchanged', () => {
  assert.equal(normalizeFilter('all'), 'all');
  assert.equal(normalizeFilter('active'), 'active');
  assert.equal(normalizeFilter('completed'), 'completed');
});

test('normalizeFilter falls back to "all" for null', () => {
  assert.equal(normalizeFilter(null), 'all');
});

test('normalizeFilter falls back to "all" for undefined', () => {
  assert.equal(normalizeFilter(undefined), 'all');
});

test('normalizeFilter falls back to "all" for an empty string', () => {
  assert.equal(normalizeFilter(''), 'all');
});

test('normalizeFilter falls back to "all" for an unrecognized string', () => {
  assert.equal(normalizeFilter('archived'), 'all');
});

test('normalizeFilter falls back to "all" for a non-string value', () => {
  assert.equal(normalizeFilter(42), 'all');
  assert.equal(normalizeFilter({}), 'all');
});
