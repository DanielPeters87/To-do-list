import { useState } from "react";

function TodoForm({ addTodo }) {
  const [input, setInput] = useState("");
  const [deadline, setDeadline] = useState("");
function handleSubmit(e) {
  e.preventDefault();
  if (!input || !deadline) return;
  addTodo(input, deadline);
  setInput("");
  setDeadline("");
}

  return (
<form onSubmit={handleSubmit}>
  <input
    type="text"
    placeholder="Enter a task..."
    value={input}
    onChange={(e) => setInput(e.target.value)}
  />

  <input
    type="datetime-local"
    value={deadline}
    onChange={(e) => setDeadline(e.target.value)}
  />

  <button type="submit">Add</button>
</form>
  );
}

export default TodoForm;