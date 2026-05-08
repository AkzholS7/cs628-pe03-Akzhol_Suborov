function TodoItem({ todo, deleteTask }) {
  return (
    <div className="todo-item">
      <span>{todo.text}</span>

      <button onClick={() => deleteTask(todo.id)}>
        Delete
      </button>
    </div>
  );
}

export default TodoItem;