// 01. JSX Syntax
// JavaScript XML extension
// Syntactic sugar for React.createElement()
// Must return a single root element (or Fragment)

import React from 'react';

// Single root element
function App() {
  return (
    <div>
      <h1>Title</h1>
      <p>Content</p>
    </div>
  );
}

// Using Fragment (no wrapper element)
function AppWithFragment() {
  return (
    <>
      <h1>Title</h1>
      <p>Content</p>
    </>
  );
}

export { App, AppWithFragment };

