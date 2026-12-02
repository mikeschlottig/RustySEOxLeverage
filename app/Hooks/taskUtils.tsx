/**
 * Writes the task list to localStorage under the key "tasks" and dispatches a "tasksUpdated" window event.
 * Exports updateTasks(newTasks: Task[]) and the local Task type (title, type, priority, url, date, completed?).
 * Side effects: localStorage write and window event dispatch; returns nothing.
 */

type Task = {
  title: string;
  type: string[];
  priority: string;
  url: string | null;
  date: string;
  completed?: boolean;
};

export const updateTasks = (newTasks: Task[]) => {
  localStorage?.setItem("tasks", JSON.stringify(newTasks));
  window.dispatchEvent(new Event("tasksUpdated"));
};
