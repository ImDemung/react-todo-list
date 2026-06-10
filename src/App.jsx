import { useState } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([
    { text: "Eat breakfast", completed: false },
    { text: "Eat lunch", completed: false },
    { text: "Eat dinner", completed: false },
  ]);

  const [inputValue, setInputValue] = useState("");

  const toggleTodo = (indexToToggle) => {
    const newTodos = todos.map((todo, index) => {
      if (index === indexToToggle) {
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    });
    setTodos(newTodos);
  };

  return (
    <div className="App">
      <h1>ToDo List</h1>
      <div className="input-wrapper">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="New Task..."
          className="input-task"
        />
        <button
          onClick={() => {
            if (inputValue.trim() !== "") {
              setTodos([...todos, { text: inputValue, completed: false }]);
              setInputValue("");
            }
          }}
          className="input-button"
        >
          Add
        </button>
      </div>
      <ul className="todo-list">
        {todos.map((todo, index) => (
          <li key={index} className={`todo-element ${todo.completed ? "task-completed" : ""}`}>
            <span>{todo.text}</span>
            <div className="todo-buttons">
              <button
                onClick={() => {
                  toggleTodo(index)
                }}
                disabled={todo.completed}
                className="todo-complete"
              >
                {todo.completed ? "Done" : "Complete"}
              </button>
              <button
                onClick={() => {
                  const newTodos = todos.filter((_, i) => i !== index);
                  setTodos(newTodos);
                }}
                className="todo-delete"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
