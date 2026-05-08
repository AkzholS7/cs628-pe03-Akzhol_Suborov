import { useState } from 'react';
import './App.css';
import TodoList from './TodoList';

function App() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState('');

  function addTask() {
    if (task.trim() === '') {
      return;
    }

    const newTodo = {
      id: Date.now(),
      text: task
    };

    setTodos([...todos, newTodo]);
    setTask('');
  }

  function deleteTask(id) {
    setTodos(todos.filter(todo => todo.id !== id));
  }

  return (
    <div className="app">
      <h1>ToDo List App</h1>

      <div className="input-area">
        <input
          type="text"
          placeholder="Enter ToDo description"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTask}>Add Task</button>
      </div>

      <TodoList todos={todos} deleteTask={deleteTask} />
    </div>
  );
}

export default App;