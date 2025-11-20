// 06. useCallback Hook
// Memoize callback functions
// Prevents unnecessary re-renders
// Dependency array

import React, { useState, useCallback, memo } from 'react';

function Parent() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  
  // Memoized callback - only changes when count changes
  const handleClick = useCallback(() => {
    console.log('Count:', count);
  }, [count]);
  
  // Memoized callback with parameters
  const handleItemClick = useCallback((id) => {
    console.log('Item clicked:', id);
  }, []); // No dependencies - function never changes
  
  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <ExpensiveChild onClick={handleClick} />
      <ItemList onItemClick={handleItemClick} />
    </div>
  );
}

const ExpensiveChild = memo(({ onClick }) => {
  console.log('ExpensiveChild rendered');
  return <button onClick={onClick}>Click me</button>;
});

function ItemList({ onItemClick }) {
  return (
    <ul>
      {[1, 2, 3].map(id => (
        <li key={id} onClick={() => onItemClick(id)}>Item {id}</li>
      ))}
    </ul>
  );
}

export { Parent, ExpensiveChild, ItemList };

