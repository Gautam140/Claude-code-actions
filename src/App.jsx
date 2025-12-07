// This is a simple React Todo App for testing Claude GitHub Action
// Create this as src/App.jsx

import { useState } from 'react';
import './App.css';

// Add these lines to test Claude's review
console.log('Testing Claude review');  // Claude should catch this
const unusedVariable = 'test';  // Claude should catch this too

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Setup Claude GitHub Action', completed: false },
    { id: 2, text: 'Create a Pull Request', completed: false },
    { id: 3, text: 'Test automated review', completed: false }
  ]);
  const [inputValue, setInputValue] = useState('');

  // Add a new todo
  const addTodo = () => {
    if (inputValue.trim() === '') return;
    
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false
    };
    
    setTodos([...todos, newTodo]);
    setInputValue('');
  };

  // Toggle todo completion
  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  // Delete a todo
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="app">
      <div className="container">
        <h1>📝 Todo List</h1>
        
        <div className="input-section">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
            placeholder="Add a new todo..."
            className="todo-input"
          />
          <button onClick={addTodo} className="add-button">
            Add
          </button>
        </div>

        <ul className="todo-list">
          {todos.map(todo => (
            <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                className="checkbox"
              />
              <span className="todo-text">{todo.text}</span>
              <button 
                onClick={() => deleteTodo(todo.id)} 
                className="delete-button"
              >
                ❌
              </button>
            </li>
          ))}
        </ul>

        {todos.length === 0 && (
          <p className="empty-message">No todos yet. Add one above! 🎉</p>
        )}

        <div className="stats">
          <p>Total: {todos.length} | Completed: {todos.filter(t => t.completed).length}</p>
        </div>
      </div>
    </div>
    
  );
}

export default App; 