// 01. Component State
// Local data that can change over time
// Triggers re-renders when updated
// Managed with useState hook or this.state

import React, { useState } from 'react';

// Functional component with useState
function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

export default Counter;

