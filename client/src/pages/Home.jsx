import React, { useEffect, useState } from "react";
import "./Home.css";
import { toast } from "react-toastify";

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
  const getTodos = async () => {
    setLoading(true);

    const response = await fetch("http://localhost:3001/api/read-todos", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();
    setTodos(data.todos);

    setLoading(false);
  };

  getTodos();
}, [token]);


  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!todo.trim()) {
      toast.error("Todo cannot be empty");
      return;
    }

    await fetch("http://localhost:3001/api/create-todo", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ todo }),
    });

    setTodo("");

    const res = await fetch("http://localhost:3001/api/read-todos", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setTodos(data.todos);

    toast.success("Todo added 📝");
  };

  const toggleComplete = async (todoId) => {
    await fetch(`http://localhost:3001/api/toggle-todo/${todoId}`, {
      method: "PATCH",
      headers: { Authorization: `Bearer ${token}` },
    });

    const res = await fetch("http://localhost:3001/api/read-todos", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setTodos(data.todos);
  };

  const handleEdit = async (todoId) => {
    const updatedTodo = prompt("Update your todo");
    if (!updatedTodo) return;

    await fetch(`http://localhost:3001/api/update-todo/${todoId}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ updatedTodo }),
    });

    const res = await fetch("http://localhost:3001/api/read-todos", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setTodos(data.todos);

    toast.info("Todo updated ✏️");
  };

  const handleDelete = async (todoId) => {
    if (!window.confirm("Delete this todo?")) return;

    await fetch(`http://localhost:3001/api/delete-todo/${todoId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    const res = await fetch("http://localhost:3001/api/read-todos", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setTodos(data.todos);

    toast.warn("Todo deleted 🗑️");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div className="home-container">
      <div className="home-card">
        <h3 className="todo-header">
          You have {todos.length} tasks |{" "}
          {todos.filter(t => t.completed).length} completed
        </h3>

        <form className="todo-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Todo"
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
          />
          <button type="submit">Add</button>
        </form>
{loading ? (
  <div className="loader"></div>

) : (
  todos.map(todo => (
    <div className="todo-item" key={todo._id}>
      <label style={{ display: "flex", gap: "10px" }}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleComplete(todo._id)}
              />
              <span
                style={{
                  textDecoration: todo.completed ? "line-through" : "none",
                }}
              >
                {todo.todo}
              </span>
            </label>

            <div className="todo-actions">
              <button onClick={() => handleEdit(todo._id)}>✏️</button>
              <button onClick={() => handleDelete(todo._id)}>🗑️</button>
            </div>
    </div>
  ))
)}
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Home;
