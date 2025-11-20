// 05. Fragments
// <>...</> or <React.Fragment>
// Group elements without wrapper
// Key prop support

import React from 'react';

// Short syntax (no keys)
function List() {
  return (
    <>
      <li>Item 1</li>
      <li>Item 2</li>
      <li>Item 3</li>
    </>
  );
}

// Full syntax (supports keys)
function Table({ items }) {
  return (
    <table>
      <tbody>
        {items.map(item => (
          <React.Fragment key={item.id}>
            <tr>
              <td>{item.name}</td>
            </tr>
            <tr>
              <td>{item.description}</td>
            </tr>
          </React.Fragment>
        ))}
      </tbody>
    </table>
  );
}

export { List, Table };

