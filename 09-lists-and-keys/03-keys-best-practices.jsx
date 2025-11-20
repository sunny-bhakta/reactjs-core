// 03. Key Best Practices
// Use stable IDs when possible
// Avoid array indices (unless list is static)
// Keys should be unique among siblings

// Best practice: Stable, unique keys
const todos = [
  { id: 1, text: 'Learn React', completed: false },
  { id: 2, text: 'Build app', completed: false },
  { id: 3, text: 'Deploy', completed: false }
];

function TodoList({ todos }) {
  return (
    <ul>
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}

// Keys in nested components
function Blog({ posts }) {
  return (
    <div>
      {posts.map(post => (
        <article key={post.id}>
          <h2>{post.title}</h2>
          <ul>
            {post.comments.map(comment => (
              <li key={comment.id}>{comment.text}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

function TodoItem({ todo }) {
  return <li>{todo.text}</li>;
}

export { TodoList, Blog, TodoItem };

