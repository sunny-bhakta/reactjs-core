// 04. State Management
// Local state vs global state
// Context API
// State management libraries (Redux, Zustand, etc.)

import React, { useState, createContext, useContext } from 'react';

// Local state (component-level)
function LocalCounter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}

// Global state with Context API
const CountContext = createContext();

function CountProvider({ children }) {
  const [count, setCount] = useState(0);
  return (
    <CountContext.Provider value={{ count, setCount }}>
      {children}
    </CountContext.Provider>
  );
}

function Counter() {
  const { count, setCount } = useContext(CountContext);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}

function App() {
  return (
    <CountProvider>
      <Counter />
      <Counter />
    </CountProvider>
  );
}

export { LocalCounter, CountProvider, Counter, App };

