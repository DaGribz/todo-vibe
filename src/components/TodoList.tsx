"use client";

import type { Todo } from "@/types/todo";
import { TodoItem } from "./TodoItem";

type TodoListProps = {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export function TodoList({ todos, onToggle, onDelete }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <p className="text-center text-zinc-500 dark:text-zinc-400">
        Aucune tâche. Ajoutez-en une ci-dessus.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-2" role="list" aria-label="Liste des tâches">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
