import { isOverdue } from './tasks.js';

export function renderTaskList(tasks, today) {
  const list = document.getElementById('task-list');
  list.innerHTML = '';

  if (tasks.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'empty-state';
    empty.textContent = 'No tasks yet — add one above.';
    list.appendChild(empty);
    return;
  }

  for (const task of tasks) {
    const item = document.createElement('li');
    const classes = ['task-item'];
    if (task.done) {
      classes.push('task-item--done');
    }
    if (isOverdue(task, today)) {
      classes.push('task-item--overdue');
    }
    item.className = classes.join(' ');
    item.dataset.id = task.id;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'task-item__toggle';
    checkbox.checked = task.done;
    item.appendChild(checkbox);

    const text = document.createElement('span');
    text.className = 'task-item__text';
    text.textContent = task.text;
    item.appendChild(text);

    const dueDateInput = document.createElement('input');
    dueDateInput.type = 'date';
    dueDateInput.className = 'task-item__due-date';
    dueDateInput.value = task.dueDate ?? '';
    dueDateInput.setAttribute('aria-label', `Due date for "${task.text}"`);
    item.appendChild(dueDateInput);

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'task-item__delete';
    deleteButton.textContent = 'Delete';
    deleteButton.setAttribute('aria-label', `Delete "${task.text}"`);
    item.appendChild(deleteButton);

    list.appendChild(item);
  }
}
