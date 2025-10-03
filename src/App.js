import React, { useEffect, useState } from "react";
import { getTodos, addTodo, updateTodo, deleteTodo } from "./api";

function App() {
  const [todos, setTodos] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTodos();
  }, []);

  async function fetchTodos() {
    setLoading(true);
    setError(null);
    try {
      const data = await getTodos();
      setTodos(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Failed to load todos");
    } finally {
      setLoading(false);
    }
  }

  async function handleAdd(e) {
    e.preventDefault();
    if (!newTitle.trim()) return;
    try {
      const created = await addTodo({
        title: newTitle.trim(),
        completed: false,
      });
      setTodos((prev) => [...prev, created]);
      setNewTitle("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function toggleCompleted(todo) {
    try {
      const updated = await updateTodo(todo.id, {
        ...todo,
        completed: !todo.completed,
      });
      setTodos((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this todo?")) return;
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="app">
      <h1>Todo App</h1>
      <form className="form" onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="Add a new todo..."
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <button className="small" type="submit">
          Add
        </button>
        <button className="small" type="button" onClick={fetchTodos}>
          Refresh
        </button>
      </form>

      {error && <div style={{ color: "red", marginBottom: 8 }}>{error}</div>}

      {loading ? (
        <div>Loading...</div>
      ) : (
        <ul className="todo-list">
          {todos.length === 0 && <li>No todos — add one!</li>}
          {todos.map((todo) => (
            <li key={todo.id} className="todo-item">
              <div className="todo-left">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleCompleted(todo)}
                />
                <span
                  style={{
                    textDecoration: todo.completed ? "line-through" : "none",
                  }}
                >
                  {todo.title}
                </span>
              </div>
              <button className="small" onClick={() => handleDelete(todo.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;

//main branch commit for rebase

//first commit for rebase

//second commit for rebase

//third commit for rebase

//fourth commit for rebase
