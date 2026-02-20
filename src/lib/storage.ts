import type { Todo } from "@/types/todo";

const STORAGE_KEY = "todo-vibe-todos";

function isClient(): boolean {
  return typeof window !== "undefined";
}

export function getTodos(): Todo[] {
  if (!isClient()) return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (t): t is Todo =>
        t != null &&
        typeof t === "object" &&
        typeof t.id === "string" &&
        typeof t.title === "string" &&
        typeof t.done === "boolean"
    );
  } catch {
    return [];
  }
}

export function saveTodos(todos: Todo[]): void {
  if (!isClient()) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch {
    // ignore
  }
}
