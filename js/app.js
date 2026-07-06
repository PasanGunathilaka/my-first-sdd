import { renderTaskList } from './ui.js';
import {
  createTask,
  addTask,
  toggleTask,
  deleteTask,
  parseStoredTasks,
} from './tasks.js';
import { loadRaw, saveRaw } from './storage.js';

let tasks = parseStoredTasks(loadRaw());

renderTaskList(tasks);

const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');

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
  input.value = '';
  renderTaskList(tasks);
  persist();
});

list.addEventListener('change', (event) => {
  if (!event.target.classList.contains('task-item__toggle')) {
    return;
  }

  const id = event.target.closest('.task-item').dataset.id;
  tasks = toggleTask(tasks, id);
  renderTaskList(tasks);
  persist();
});

list.addEventListener('click', (event) => {
  if (!event.target.classList.contains('task-item__delete')) {
    return;
  }

  const id = event.target.closest('.task-item').dataset.id;
  tasks = deleteTask(tasks, id);
  renderTaskList(tasks);
  persist();
});
