export default function TodoList({ todos, deleteTodo }) {
  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo._id}>
          {todo.text}
          <button
            onClick={() => deleteTodo(todo._id)}
            style={{ marginLeft: "10px" }}
          >
            X
          </button>
        </li>
      ))}
    </ul>
  );
}
