const STORAGE_KEY = 'todo-list.tasks';
const FILTER_STORAGE_KEY = 'todo-list.filter';

export function loadRaw() {
  return localStorage.getItem(STORAGE_KEY);
}

export function saveRaw(json) {
  localStorage.setItem(STORAGE_KEY, json);
}

export function loadFilterRaw() {
  return localStorage.getItem(FILTER_STORAGE_KEY);
}

export function saveFilterRaw(filter) {
  localStorage.setItem(FILTER_STORAGE_KEY, filter);
}
