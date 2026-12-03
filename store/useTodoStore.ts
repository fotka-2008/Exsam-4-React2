import { create } from "zustand";
import { Todo } from "@/types/todo";

interface TodoStore {
  search: string;
  isCompleted: string;
  priority: string;
  page: number;
  isOpen: boolean;
  selectedTodo: Todo | null;

  setSearch: (val: string) => void;
  setIsCompleted: (val: string) => void;
  setPriority: (val: string) => void;
  setPage: (val: number) => void;
  openAdd: () => void;
  openEdit: (todo: Todo) => void;
  closeModal: () => void;
}

export const useTodoStore = create<TodoStore>((set) => ({
  search: "",
  isCompleted: "",
  priority: "",
  page: 1,
  isOpen: false,
  selectedTodo: null,

  setSearch: (val) => set({ search: val, page: 1 }),
  setIsCompleted: (val) => set({ isCompleted: val, page: 1 }),
  setPriority: (val) => set({ priority: val, page: 1 }),
  setPage: (val) => set({ page: val }),
  openAdd: () => set({ isOpen: true, selectedTodo: null }),
  openEdit: (todo) => set({ isOpen: true, selectedTodo: todo }),
  closeModal: () => set({ isOpen: false, selectedTodo: null }),
}));