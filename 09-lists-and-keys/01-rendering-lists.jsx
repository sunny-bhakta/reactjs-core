// 01. Rendering Lists
// map() function
// Array of elements
// Dynamic lists

function NumberList({ numbers }) {
  const listItems = numbers.map(number => (
    <li key={number.toString()}>{number}</li>
  ));
  
  return <ul>{listItems}</ul>;
}

// Inline map
function TodoList({ todos }) {
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          <span>{todo.text}</span>
          <button>Delete</button>
        </li>
      ))}
    </ul>
  );
}

// Filtering and mapping
function ActiveTodos({ todos }) {
  return (
    <ul>
      {todos
        .filter(todo => !todo.completed)
        .map(todo => (
          <li key={todo.id}>{todo.text}</li>
        ))
      }
    </ul>
  );
}

export { NumberList, TodoList, ActiveTodos };

