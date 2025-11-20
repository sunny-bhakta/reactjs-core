// 02. React Elements
// Immutable objects describing what you want to see on the screen
// Created using React.createElement() or JSX

import React from 'react';

// JSX (recommended)
const element = <h1>Hello, World!</h1>;

// Equivalent using React.createElement()
const element2 = React.createElement('h1', null, 'Hello, World!');

// Elements are immutable - you create new ones to update UI
function tick() {
  const element = (
    <div>
      <h1>Hello, world!</h1>
      <h2>It is {new Date().toLocaleTimeString()}.</h2>
    </div>
  );
  // ReactDOM.render(element, document.getElementById('root'));
}

export { element, element2, tick };

