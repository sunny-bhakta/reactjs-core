// 02. State Updates
// Asynchronous updates
// Batching of state updates
// Functional updates for dependent state

import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  // Multiple state updates are batched
  const handleClick = () => {
    setCount(count + 1);
    setCount(count + 1); // Uses previous count value
    // Result: count increases by 1, not 2
  };
  
  // Functional update for dependent state
  const handleIncrement = () => {
    setCount(prevCount => prevCount + 1);
    setCount(prevCount => prevCount + 1); // Uses previous state
    // Result: count increases by 2
  };
  
  // Updating object state
  const [user, setUser] = useState({ name: 'John', age: 30 });
  
  const updateAge = () => {
    setUser(prevUser => ({
      ...prevUser,
      age: prevUser.age + 1
    }));
  };
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={handleClick}>Click (batched)</button>
      <button onClick={handleIncrement}>Increment (functional)</button>
      <div>
        <p>User: {user.name}, Age: {user.age}</p>
        <button onClick={updateAge}>Increase Age</button>
      </div>
    </div>
  );
}

export default Counter;

