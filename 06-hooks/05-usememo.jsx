// 05. useMemo Hook
// Memoize expensive calculations
// Performance optimization
// Dependency array

import React, { useMemo } from 'react';

function ExpensiveComponent({ items, filter }) {
  // Expensive calculation - only recomputes when items or filter changes
  const filteredItems = useMemo(() => {
    return items.filter(item => 
      item.name.toLowerCase().includes(filter.toLowerCase())
    );
  }, [items, filter]);
  
  // Without useMemo, this would run on every render
  const sortedItems = useMemo(() => {
    return [...filteredItems].sort((a, b) => a.name.localeCompare(b.name));
  }, [filteredItems]);
  
  return (
    <ul>
      {sortedItems.map(item => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
}

export default ExpensiveComponent;

