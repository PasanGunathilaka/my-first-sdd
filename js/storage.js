const STORAGE_KEY = 'todo-list.tasks';

export function loadRaw() {
  return localStorage.getItem(STORAGE_KEY);
}

export function saveRaw(json) {
  localStorage.setItem(STORAGE_KEY, json);
}
