"use client";

import { useQuery } from "@tanstack/react-query";
import { getTodos } from "@/lib/api";
import { useTodoStore } from "@/store/useTodoStore";
import { Todo } from "@/types/todo";

import StatsBar from "@/components/StatsBar";
import FilterBar from "@/components/FilterBar";
import TodoCard from "@/components/TodoCard";
import TodoForm from "@/components/TodoForm";

export default function HomePage() {
  const { search, isCompleted, priority, page, setPage } = useTodoStore();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["todos", search, isCompleted, priority, page],
    queryFn: () => getTodos(search, isCompleted, priority, page),
  });

  const todos: Todo[] = data?.data || [];
  const totalPages: number = data?.totalPages || 1;

  return (
    <main className="p-4">
      <h1 className="text-xl font-bold mb-3">Todo List</h1>
      <StatsBar />
      <FilterBar />
      <TodoForm />

      {isLoading && <p>Loading...</p>}
      {isError && <p>Error loading todos</p>}
      {!isLoading && todos.length === 0 && <p>No todos found</p>}
      

      <div>
        {todos.map((todo) => (
          <TodoCard key={todo.id} todo={todo} />
        ))}
      </div>

      {totalPages > 1 && (


        <div className="flex gap-2 mt-4">
          <button onClick={() => setPage(page - 1)} disabled={page <= 1} className="border px-2 py-1">
            Prev
          </button>
          <span>
            {page} / {totalPages}
          </span>
          <button onClick={() => setPage(page + 1)} disabled={page >= totalPages} className="border px-2 py-1">
            Next
          </button>
        </div>
      )}
    </main>
  );
}