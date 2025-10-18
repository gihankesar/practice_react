import { useState } from "react";
import "./box.css";
function App() {
  const [input, setInput] = useState(""); // input value
  const [todos, setTodos] = useState([]); // list of todos
  const [editIndex, setEditIndex] = useState(null); // which todo is being edited

  const handleInput = (e) => setInput(e.target.value);

  const addTodo = () => {
    if (input.trim() === "") return;

    if (editIndex !== null) {
      // editing existing todo
      const updatedTodos = [...todos];
      updatedTodos[editIndex].text = input;
      setTodos(updatedTodos);
      setEditIndex(null);
    } else {
      // adding new todo
      setTodos([...todos, { text: input, done: false }]);
    }

    setInput("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") addTodo();
  };

  const deleteTodo = (index) => {
    const newTodos = [...todos];
    newTodos[index].removing = true;
    setTodos(newTodos);

    setTimeout(() => {
      setTodos(todos.filter((_, i) => i !== index));
    }, 300); // matches CSS transition
  };

  const toggleDone = (index) => {
    const updatedTodos = [...todos];
    updatedTodos[index].done = !updatedTodos[index].done;
    setTodos(updatedTodos);
  };

  const editTodo = (index) => {
    setInput(todos[index].text);
    setEditIndex(index);
  };

  return (
    <>
      <h1>Todo App</h1>
      <input
        type="text"
        placeholder="What else?"
        value={input}
        onChange={handleInput}
        onKeyDown={handleKeyPress}
      />
      <button onClick={addTodo}>{editIndex !== null ? "SAVE" : "ADD"}</button>

      <ul>
        {todos.map((todo, index) => (
          <li
            key={index}
            className={`${todo.done ? "done" : ""} ${
              todo.removing ? "removing" : ""
            }`}
          >
            <input
              type="checkbox"
              checked={todo.done}
              onChange={() => toggleDone(index)}
            />
            {todo.text}
            <button onClick={() => editTodo(index)}>EDIT</button>
            <button onClick={() => deleteTodo(index)}>DELETE</button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
