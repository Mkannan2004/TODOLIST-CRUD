import { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircle, faTrash, faPen, faSignOutAlt } from "@fortawesome/free-solid-svg-icons";

import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

export default function Todo() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  
  const fetchTodos = async () => {
    const res = await axios.get("http://localhost:5000/api/todos", config);
    setTodos(res.data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  
  const addTodo = async () => {
    if (!title.trim()) return;

    await axios.post(
      "http://localhost:5000/api/todos",
      { title },
      config
    );

    setTitle("");
    fetchTodos();
  };


  const deleteTodo = async (id) => {
    const res = await Swal.fire({
      title: "Delete task?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
    });

    if (!res.isConfirmed) return;

    await axios.delete(`http://localhost:5000/api/todos/${id}`, config);
    setTodos((prev) => prev.filter((t) => t._id !== id));
  };

   const toggleComplete = async (todo) => {
    const updated = !todo.completed;

    setTodos((prev) =>
      prev.map((t) =>
        t._id === todo._id ? { ...t, completed: updated } : t
      )
    );

    await axios.put(
      `http://localhost:5000/api/todos/${todo._id}`,
      { completed: updated },
      config
    );
  };


  const updateTodo = async (id) => {
    if (!editText.trim()) return;

    await axios.put(
      `http://localhost:5000/api/todos/${id}`,
      { title: editText },
      config
    );

    setEditingId(null);
    setEditText("");
    fetchTodos();
  };

 
  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="todo-container">

      <h1>✨ My Todo App</h1>

      
      <div className="input-box">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task..."
        />
        <button onClick={addTodo}>Add</button>
      </div>

  
      <div className="todo-list">
        {todos.map((todo) => (
          <div key={todo._id} className="todo-item">

         
            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>

        
              <FontAwesomeIcon
                icon={faCircle}
                onClick={() => toggleComplete(todo)}
                style={{
                  cursor: "pointer",
                  fontSize: "18px",
                  color: todo.completed ? "green" : "white",
                }}
              />

            
              {editingId === todo._id ? (
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
              ) : (
                <span
                  style={{
                    textDecoration: todo.completed ? "line-through" : "none",
                    color: todo.completed ? "#aaa" : "#fff",
                  }}
                >
                  {todo.title}
                </span>
              )}
            </div>

          
            <div style={{ display: "flex", gap: "12px" }}>
              {editingId === todo._id ? (
                <button onClick={() => updateTodo(todo._id)}>Save</button>
              ) : (
                <FontAwesomeIcon
                  icon={faPen}
                  onClick={() => {
                    setEditingId(todo._id);
                    setEditText(todo.title);
                  }}
                  style={{ cursor: "pointer", color: "#38bdf8" }}
                />
              )}

              <FontAwesomeIcon
                icon={faTrash}
                onClick={() => deleteTodo(todo._id)}
                style={{ cursor: "pointer", color: "red" }}
              />
            </div>
          </div>
        ))}
      </div>


      <div className="logout-wrapper">
        <button onClick={handleLogout} className="logout-btn">
          <FontAwesomeIcon icon={faSignOutAlt} /> Logout
        </button>
      </div>
    </div>
  );
}