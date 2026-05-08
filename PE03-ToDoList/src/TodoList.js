import TodoItem from './TodoItem';

function TodoList({ todos, deleteTask }) {
  return (
    <div className="todo-list">
      {todos.length === 0 ? (
        <p>No tasks yet. Add a task above.</p>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            deleteTask={deleteTask}
          />
        ))
      )}
    </div>
  );
}

export default TodoList;