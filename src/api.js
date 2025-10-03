const BASE = "http://localhost:8080/api"; // backend base URL

async function handleResponse(res) {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || res.statusText);
  }
  return res.status === 204 ? null : res.json();
}

export async function getTodos() {
  const res = await fetch(`${BASE}/todos`);
  return handleResponse(res);
}

export async function addTodo(todo) {
  const res = await fetch(`${BASE}/todos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(todo),
  });
  return handleResponse(res);
}

export async function updateTodo(id, todo) {
  const res = await fetch(`${BASE}/todos/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(todo),
  });
  return handleResponse(res);
}

export async function deleteTodo(id) {
  const res = await fetch(`${BASE}/todos/${id}`, {
    method: "DELETE",
  });
  return handleResponse(res);
}
