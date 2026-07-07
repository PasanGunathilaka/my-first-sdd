// Pure core task-list logic. Functions are added here per user story
// (createTask/addTask, toggleTask, deleteTask, parseStoredTasks).

let nextId = 0;

function generateId() {
  nextId += 1;
  return `${Date.now()}-${nextId}`;
}

export function createTask(text) {
  const trimmed = text.trim();
  if (trimmed === '') {
    return null;
  }
  return {
    id: generateId(),
    text: trimmed,
    done: false,
    createdAt: Date.now(),
    dueDate: null,
  };
}

export function addTask(list, task) {
  return [...list, task];
}

export function toggleTask(list, id) {
  return list.map((task) =>
    task.id === id ? { ...task, done: !task.done } : task
  );
}

export function deleteTask(list, id) {
  return list.filter((task) => task.id !== id);
}

export function parseStoredTasks(raw) {
  if (raw === null) {
    return [];
  }

  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return [];
  }

  if (!Array.isArray(parsed)) {
    return [];
  }

  return parsed.map((task) => ({
    dueDate: null,
    ...task,
  }));
}

export function setDueDate(list, id, dueDate) {
  return list.map((task) =>
    task.id === id ? { ...task, dueDate } : task
  );
}

export function isOverdue(task, today) {
  return task.dueDate !== null && task.done === false && task.dueDate < today;
}
