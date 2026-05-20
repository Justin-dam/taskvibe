import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [inputValue, setInputValue] = useState('');
  const [category, setCategory] = useState('Personal');
  const [todos, setTodos] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editValue, setEditValue] = useState('');

  // Load from localStorage
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) setTodos(JSON.parse(savedTodos));
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (inputValue.trim() === '') return;

    setTodos([...todos, {
      id: Date.now(),
      text: inputValue,
      category: category,
      completed: false
    }]);
    setInputValue('');
  };

  const toggleComplete = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const startEdit = (index) => {
    setEditIndex(index);
    setEditValue(todos[index].text);
  };

  const saveEdit = () => {
    if (editValue.trim() === '') return;
    
    const updatedTodos = [...todos];
    updatedTodos[editIndex].text = editValue;
    setTodos(updatedTodos);
    
    setEditIndex(null);
    setEditValue('');
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const deleteAll = () => {
    if (window.confirm("Delete all tasks?")) {
      setTodos([]);
    }
  };

  return (
    <div className="app">
      <h1>TaskVibe ✅</h1>
      <p className="subtitle">Stay organized • Get things done</p>

      {/* Add New Task */}
      <div className="add-form">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="What needs to be done?"
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="Personal">Personal</option>
          <option value="Work">Work</option>
          <option value="Study">Study</option>
          <option value="Shopping">Shopping</option>
          <option value="Others">Others</option>
        </select>

        <button onClick={addTodo}>Add Task</button>
      </div>

      {/* Todo List */}
      <div className="todo-list">
        {todos.length === 0 ? (
          <p className="empty">No tasks yet. Add one above! ✨</p>
        ) : (
          todos.map((todo, index) => (
            <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              {editIndex === index ? (
                // Edit Mode
                <div className="edit-mode">
                  <input
                    type="text"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                  />
                  <button onClick={saveEdit}>Save</button>
                  <button onClick={() => setEditIndex(null)}>Cancel</button>
                </div>
              ) : (
                // Normal Mode
                <>
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleComplete(todo.id)}
                  />
                  <div className="todo-content">
                    <span>{todo.text}</span>
                    <small className="category">{todo.category}</small>
                  </div>
                  <div className="actions">
                    <button onClick={() => startEdit(index)} className="edit-btn">Edit</button>
                    <button onClick={() => deleteTodo(todo.id)} className="delete-btn">Delete</button>
                  </div>
                </>
              )}
            </div>
          ))
        )}
      </div>

      <div className="footer">
        <p>Total Tasks: {todos.length}</p>
        <button onClick={deleteAll} className="delete-all">Delete All</button>
      </div>
    </div>
  );
}

export default App;