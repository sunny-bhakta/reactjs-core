// 01. Passing Props
// Data passed from parent to child components
// Read-only (immutable)
// Unidirectional data flow

// Child component
function UserCard({ name, email, age }) {
  return (
    <div>
      <h3>{name}</h3>
      <p>Email: {email}</p>
      <p>Age: {age}</p>
    </div>
  );
}

// Parent component
function App() {
  const user = {
    name: 'John Doe',
    email: 'john@example.com',
    age: 30
  };
  
  return (
    <UserCard 
      name={user.name}
      email={user.email}
      age={user.age}
    />
  );
}

export { UserCard, App };

