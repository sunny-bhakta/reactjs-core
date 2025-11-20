// 02. Ternary Operator
// Inline conditional rendering
// condition ? true : false

function UserStatus({ isOnline }) {
  return (
    <div>
      <span>{isOnline ? 'Online' : 'Offline'}</span>
      {isOnline ? (
        <div className="online-indicator">🟢</div>
      ) : (
        <div className="offline-indicator">🔴</div>
      )}
    </div>
  );
}

// Nested ternary (use sparingly)
function Status({ status }) {
  return (
    <div>
      {status === 'loading' ? 'Loading...' : 
       status === 'error' ? 'Error occurred' : 
       'Success'}
    </div>
  );
}

export { UserStatus, Status };

