// 02. useMemo and useCallback
// Memoize expensive calculations
// Memoize callback functions
// Performance optimization

import React, { useState, useMemo, useCallback, memo } from 'react';

function ExpensiveList({ items, filter }) {
  // Expensive filtering - only recomputes when items or filter changes
  const filteredItems = useMemo(() => {
    console.log('Filtering items...');
    return items.filter(item =>
      item.name.toLowerCase().includes(filter.toLowerCase())
    );
  }, [items, filter]);
  
  // Expensive sorting
  const sortedItems = useMemo(() => {
    console.log('Sorting items...');
    return [...filteredItems].sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }, [filteredItems]);
  
  return (
    <ul>
      {sortedItems.map(item => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
}

// useCallback example
function Parent() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  
  // Memoized callback - only changes when count changes
  const handleClick = useCallback(() => {
    console.log('Count:', count);
  }, [count]);
  
  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <ExpensiveChild onClick={handleClick} />
    </div>
  );
}

const ExpensiveChild = memo(({ onClick }) => {
  console.log('ExpensiveChild rendered');
  return <button onClick={onClick}>Click me</button>;
});

export { ExpensiveList, Parent, ExpensiveChild };

