"use client";

import { useState, useEffect, useCallback } from "react";
import type { Todo } from "@/types/todo";
import { getTodos, saveTodos } from "@/lib/storage";
import { AddTodo } from "@/components/AddTodo";
import { TodoList } from "@/components/TodoList";

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTodos(getTodos());
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    saveTodos(todos);
  }, [mounted, todos]);

  const handleAdd = useCallback((title: string) => {
    setTodos((prev) => [
      ...prev,
      { id: generateId(), title, done: false },
    ]);
  }, []);

  const handleToggle = useCallback((id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }, []);

  const handleDelete = useCallback((id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }, []);

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-950">
        <p className="text-zinc-500">Chargement…</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <main className="mx-auto max-w-xl px-4 py-12">
        <h1 className="mb-8 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
          Todo
        </h1>
        <div className="flex flex-col gap-6">
          <AddTodo onAdd={handleAdd} />
          <TodoList
            todos={todos}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        </div>
      </main>
    </div>
  );
}
