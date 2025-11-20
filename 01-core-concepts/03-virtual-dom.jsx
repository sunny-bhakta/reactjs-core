// 03. Virtual DOM
// In-memory representation of the real DOM
// React compares virtual DOM trees to determine changes
// Efficient updates through reconciliation

import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  // React creates a virtual representation
  // When state changes, React compares old vs new virtual DOM
  // Only updates what changed in the real DOM
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

export default Counter;

