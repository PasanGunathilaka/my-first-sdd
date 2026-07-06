export function renderTaskList(tasks) {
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
    item.className = task.done ? 'task-item task-item--done' : 'task-item';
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

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'task-item__delete';
    deleteButton.textContent = 'Delete';
    deleteButton.setAttribute('aria-label', `Delete "${task.text}"`);
    item.appendChild(deleteButton);

    list.appendChild(item);
  }
}
