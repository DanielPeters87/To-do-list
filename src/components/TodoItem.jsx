import { useEffect, useState } from "react";

function TodoItem({ todo, deleteTodo, toggleTodo }) {
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    function updateCountdown() {
      const now = new Date();
      const due = new Date(todo.deadline);
      const difference = due - now;

      if (difference <= 0) {
        setTimeLeft("Time's up!");
        return;
      }

      const hours = Math.floor(difference / (1000 * 60 * 60));
      const minutes = Math.floor((difference / (1000 * 60)) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
    }

    updateCountdown(); // run immediately

    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, [todo.deadline]);

return (
  <div className="todo-item"
    style={{
      background: "#e5e5e2",
      padding: "12px",
      borderRadius: "8px",
      marginTop: "12px",
      boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    }}
  >
    <span className="todo-text"
      onClick={() => toggleTodo(todo.id)}
      style={{
        textDecoration: todo.completed ? "line-through" : "none",
        cursor: "pointer",
        fontWeight: "normal",
        fontSize: "26px",
        color: "#000000"
      }}
    >
      {todo.text}
    </span>

    <p style={{ fontSize: "13px", color: "#666", marginTop: "6px" }}>
      Deadline: {new Date(todo.deadline).toLocaleString()}
    </p>

    <p style={{ fontSize: "14px", color: "#0077ff" }}>
      ⏳ {timeLeft}
    </p>

    <button
      onClick={() => deleteTodo(todo.id)}
      style={{
        marginTop: "8px",
        padding: "5px 10px",
        borderRadius: "5px",
        border: "none",
        background: "#0f1925",
        cursor: "pointer"
      }}
    >
      ❌
    </button>
  </div>
);
}

export default TodoItem;