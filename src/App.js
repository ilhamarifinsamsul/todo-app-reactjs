import { useState } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  function addTodo(e) {
    e.preventDefault();

    if (!text.trim()) return;

    setTodos([
      ...todos,
      {
        id: Date.now(),
        title: text,
      },
    ]);
    console.log(todos);

    setText("");
  }

  function deleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }
  return (
    <div className="container">
      <h2 className="title">Todo List</h2>

      <form className="form" onSubmit={addTodo}>
        <input
          className="input"
          type="text"
          placeholder="Tambah Todo List"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="add-btn">Add</button>
      </form>

      <ul className="list">
        {todos.map((todo) => (
          <li key={todo.id} className="item">
            <span>{todo.title}</span>
            <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
              🗑 Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
