// 01. React.memo
// Memoize functional components
// Prevent unnecessary re-renders
// Shallow comparison

import React, { useState } from 'react';

// Basic memo
const ExpensiveComponent = React.memo(function ExpensiveComponent({ data }) {
  // Expensive rendering logic
  return <div>{/* Complex UI */}</div>;
});

// Custom comparison function
const UserCard = React.memo(
  function UserCard({ user, onUpdate }) {
    return (
      <div>
        <h3>{user.name}</h3>
        <button onClick={() => onUpdate(user.id)}>Update</button>
      </div>
    );
  },
  (prevProps, nextProps) => {
    // Return true if props are equal (skip re-render)
    // Return false if props are different (re-render)
    return prevProps.user.id === nextProps.user.id &&
           prevProps.user.name === nextProps.user.name;
  }
);

// Usage
function App() {
  const [count, setCount] = useState(0);
  const [user, setUser] = useState({ id: 1, name: 'John' });
  
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      {/* UserCard won't re-render when count changes */}
      <UserCard user={user} onUpdate={setUser} />
    </div>
  );
}

export { ExpensiveComponent, UserCard, App };

