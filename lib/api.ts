const API = "https://to-dos-api.softclub.tj/api";

export async function getTodos(search = "", isCompleted = "", priority = "", page = 1) {
  let url = `${API}/todos?page=${page}&pageSize=10`;
  if (search) url += `&search=${search}`;
  if (isCompleted) url += `&isCompleted=${isCompleted}`;
  if (priority) url += `&priority=${priority}`;

  const res = await fetch(url);
  return res.json();
 
}

export async function getStats() {
  const res = await fetch(`${API}/todos/stats`);
  return res.json();
}

export async function getUsers() {
  const res = await fetch(`${API}/users?page=1&pageSize=100`);
  return res.json();
}

export async function addTodo(formData: FormData) {
  const res = await fetch(`${API}/todos`, {
    method: "POST",
    body: formData,
  });
  return res.json();
}

export async function editTodo(id: number, data: any) {
  const res = await fetch(`${API}/todos/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteTodo(id: number) {
  await fetch(`${API}/todos/${id}`, {
    method: "DELETE",
  });
}

export async function changeStatus(id: number) {
  const res = await fetch(`${API}/todos/${id}/status`, {
    method: "PATCH",
  });
  return res.json();
}

export async function addImages(id: number, formData: FormData) {
  const res = await fetch(`${API}/todos/${id}/images`, {
    method: "POST",
    body: formData,
  });
  return res.json();
}

export async function deleteImage(imageId: number) {
  await fetch(`${API}/todos/images/${imageId}`, {
    method: "DELETE",
  });
}

export async function addMockTodos() {
  const res = await fetch(`${API}/mock/todos`, {
    method: "POST",
  });
  return res.json();
}