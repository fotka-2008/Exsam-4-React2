"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addMockTodos } from "@/lib/api";
import { useTodoStore } from "@/store/useTodoStore";

export default function FilterBar() {
  const {
    search,
    isCompleted,
    priority,
    setSearch,
    setIsCompleted,
    setPriority,
    openAdd,
  } = useTodoStore();

  const queryClient = useQueryClient();

  const mockMutation = useMutation({
    mutationFn: addMockTodos,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });

  return (
    <div className="flex flex-wrap gap-2 mb-4">
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border px-2 py-1"
      />

      <select
        value={isCompleted}
        onChange={(e) => setIsCompleted(e.target.value)}
        className="border px-2 py-1"
      >
        <option value="">All Status</option>
        <option value="true">Completed</option>
        <option value="false">Active</option>
      </select>

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="border px-2 py-1"
      >
        <option value="">All Priority</option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <button onClick={openAdd} className="border px-2 py-1">
        + Add Todo
      </button>

      <button
        onClick={() => mockMutation.mutate()}
        disabled={mockMutation.isPending}
        className="border px-2 py-1"
      >
        {mockMutation.isPending ? "Adding..." : "+10 Mock"}
      </button>
    </div>
  );
}