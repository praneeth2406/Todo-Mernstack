import { useState, useEffect } from "react";
import axios from "axios";
import TodoList from "./components/TodoList";

const API = "http://localhost:5000/api/todos";

export default function App() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const res = await axios.get(API);
    setTodos(res.data);
  };

  const addTodo = async () => {
    if (!text) return;
    await axios.post(API, { text });
    setText("");
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchTodos();
  };

  return (
    <div style={{ width: "350px", margin: "auto", marginTop: "50px" }}>
      <h1>Todo App</h1>

      <input
        placeholder="Add todo"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ padding: "8px" }}
      />
      <button onClick={addTodo} style={{ marginLeft: "10px" }}>
        Add
      </button>

      <TodoList todos={todos} deleteTodo={deleteTodo} />
    </div>
  );
}
