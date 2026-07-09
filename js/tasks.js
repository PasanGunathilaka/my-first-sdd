// Pure core task-list logic. Functions are added here per user story
// (createTask/addTask, toggleTask, deleteTask, parseStoredTasks).

let nextId = 0;

function generateId() {
  nextId += 1;
  return `${Date.now()}-${nextId}`;
}

const PRIORITY_RANK = { High: 0, Medium: 1, Low: 2 };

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
    priority: 'Medium',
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

  return parsed.map((task) => {
    const priority = PRIORITY_RANK.hasOwnProperty(task.priority) ? task.priority : 'Medium';
    return { dueDate: null, ...task, priority };
  });
}

export function setDueDate(list, id, dueDate) {
  return list.map((task) =>
    task.id === id ? { ...task, dueDate } : task
  );
}

export function isOverdue(task, today) {
  return task.dueDate !== null && task.done === false && task.dueDate < today;
}

export function setPriority(list, id, priority) {
  return list.map((task) =>
    task.id === id ? { ...task, priority } : task
  );
}

export function filterTasksForDisplay(list, filter) {
  if (filter === 'active') {
    return list.filter((task) => task.done === false);
  }
  if (filter === 'completed') {
    return list.filter((task) => task.done === true);
  }
  return list.slice();
}

const KNOWN_FILTERS = new Set(['all', 'active', 'completed']);

export function normalizeFilter(value) {
  return KNOWN_FILTERS.has(value) ? value : 'all';
}

export function sortTasksForDisplay(list) {
  return list.slice().sort((a, b) => {
    const rankDiff = PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
    return rankDiff !== 0 ? rankDiff : a.createdAt - b.createdAt;
  });
}
