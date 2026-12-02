import { useState, useEffect } from 'react';
import './todoList.scss';

function TodoList() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todoList');
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState('');
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');

  useEffect(() => {
    localStorage.setItem('todoList', JSON.stringify(todos));
  }, [todos]);

  function addTodo(e) {
    e.preventDefault();
    if (!input.trim()) return;

    setTodos([...todos, { id: Date.now(), text: input.trim(), checked: false }]);
    setInput('');
  }

  function toggleCheck(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, checked: !todo.checked } : todo
      )
    );
  }

  function saveEdit(id) {
    if (!editText.trim()) return;

    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: editText.trim() } : todo
      )
    );
    setEditId(null);
  }

  return (
    <div className="todo-page">
      <h1 className="todo-heading">Create you todo List</h1>

      <form className="todo-input-row" onSubmit={addTodo}>
        <input
          className="todo-input"
          type="text"
          placeholder="Add a new task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button className="todo-btn" type="submit">
          Add
        </button>
      </form>

      {todos.length > 0 && (
        <div className="todo-actions">
          <button
            className="todo-btn todo-btn--secondary todo-btn--small"
            type="button"
            onClick={() => setTodos(todos.filter((todo) => !todo.checked))}
            disabled={!todos.some((todo) => todo.checked)}
          >
            Remove Checked
          </button>
          <button
            className="todo-btn todo-btn--secondary todo-btn--small"
            type="button"
            onClick={() => setTodos([])}
          >
            Remove All
          </button>
        </div>
      )}

      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className="todo-item">
            <input
              type="checkbox"
              checked={todo.checked}
              onChange={() => toggleCheck(todo.id)}
            />

            {editId === todo.id ? (
              <>
                <input
                  className="todo-edit-input"
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button
                  className="todo-btn todo-btn--small"
                  type="button"
                  onClick={() => saveEdit(todo.id)}
                >
                  Save
                </button>
              </>
            ) : (
              <>
                <span className={`todo-text${todo.checked ? ' checked' : ''}`}>
                  {todo.text}
                </span>
                <button
                  className="todo-btn todo-btn--secondary todo-btn--small"
                  type="button"
                  onClick={() => {
                    setEditId(todo.id);
                    setEditText(todo.text);
                  }}
                >
                  Edit
                </button>
                <button
                  className="todo-btn todo-btn--secondary todo-btn--small"
                  type="button"
                  onClick={() => setTodos(todos.filter((t) => t.id !== todo.id))}
                >
                  Remove
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
