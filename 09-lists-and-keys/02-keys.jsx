// 02. Keys
// Unique identifiers for list items
// Help React identify changes
// Should be stable and unique

// Good: Using unique ID
function UserList({ users }) {
  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

// Acceptable: Using index (only if list is static)
function StaticList({ items }) {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

// Bad: Using index for dynamic lists
function BadExample({ items }) {
  // Don't do this if items can be reordered, added, or removed
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{item.name}</li>
      ))}
    </ul>
  );
}

export { UserList, StaticList, BadExample };

