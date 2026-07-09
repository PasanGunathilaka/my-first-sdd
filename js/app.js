import { renderTaskList } from './ui.js';
import {
  createTask,
  addTask,
  toggleTask,
  deleteTask,
  parseStoredTasks,
  setDueDate,
  setPriority,
  sortTasksForDisplay,
  filterTasksForDisplay,
  normalizeFilter,
} from './tasks.js';
import { loadRaw, saveRaw, loadFilterRaw, saveFilterRaw } from './storage.js';

function getTodayString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

let tasks = parseStoredTasks(loadRaw());
let currentFilter = normalizeFilter(loadFilterRaw());

function render() {
  const visibleTasks = filterTasksForDisplay(sortTasksForDisplay(tasks), currentFilter);
  renderTaskList(visibleTasks, getTodayString(), currentFilter);

  for (const button of filters.querySelectorAll('.task-filter')) {
    button.classList.toggle('task-filter--active', button.dataset.filter === currentFilter);
  }
}

const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const dueDateInput = document.getElementById('task-due-date-input');
const priorityInput = document.getElementById('task-priority-input');
const list = document.getElementById('task-list');
const filters = document.getElementById('task-filters');

render();

filters.addEventListener('click', (event) => {
  if (!event.target.classList.contains('task-filter')) {
    return;
  }

  currentFilter = event.target.dataset.filter;
  saveFilterRaw(currentFilter);
  render();
});

function persist() {
  saveRaw(JSON.stringify(tasks));
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const task = createTask(input.value);
  if (task === null) {
    return;
  }

  tasks = addTask(tasks, task);
  if (dueDateInput.value !== '') {
    tasks = setDueDate(tasks, task.id, dueDateInput.value);
  }
  tasks = setPriority(tasks, task.id, priorityInput.value);

  input.value = '';
  dueDateInput.value = '';
  priorityInput.value = 'Medium';
  render();
  persist();
});

list.addEventListener('change', (event) => {
  const id = event.target.closest('.task-item')?.dataset.id;
  if (!id) {
    return;
  }

  if (event.target.classList.contains('task-item__toggle')) {
    tasks = toggleTask(tasks, id);
    render();
    persist();
    return;
  }

  if (event.target.classList.contains('task-item__due-date')) {
    tasks = setDueDate(tasks, id, event.target.value === '' ? null : event.target.value);
    render();
    persist();
    return;
  }

  if (event.target.classList.contains('task-item__priority')) {
    tasks = setPriority(tasks, id, event.target.value);
    render();
    persist();
  }
});

list.addEventListener('click', (event) => {
  if (!event.target.classList.contains('task-item__delete')) {
    return;
  }

  const id = event.target.closest('.task-item').dataset.id;
  tasks = deleteTask(tasks, id);
  render();
  persist();
});
