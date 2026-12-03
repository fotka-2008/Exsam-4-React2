export interface TodoImage {
  id: number;
  url: string;
}

export interface TodoOwner {
  id: number;
  name: string;
}

export interface Todo {
  id: number;
  name: string;
  description: string;
  isCompleted: boolean;
  priority: "low" | "medium" | "high";
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
  userId: number;
  owner: TodoOwner | null;
  images: TodoImage[];
}

export interface TodosResponse {
  data: Todo[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

export interface TodoStats {
  total: number;
  completed: number;
  active: number;
  overdue: number;
  byPriority: {
    low: number;
    medium: number;
    high: number;
  };
}

export interface User {
  id: number;
  name: string;
  age: number;
  status: boolean;
  createdAt: string;
}

export interface UsersResponse {
  data: User[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}