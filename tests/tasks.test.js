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
