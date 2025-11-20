// 01. if/else Statements
// Traditional conditional logic
// Early returns
// Guard clauses

function Greeting({ isLoggedIn, user }) {
  // Early return
  if (!isLoggedIn) {
    return <div>Please log in</div>;
  }
  
  // Guard clause
  if (!user) {
    return <div>Loading user...</div>;
  }
  
  return <div>Welcome, {user.name}!</div>;
}

// if/else in JSX
function Message({ count }) {
  let message;
  if (count === 0) {
    message = <p>No items</p>;
  } else if (count === 1) {
    message = <p>One item</p>;
  } else {
    message = <p>{count} items</p>;
  }
  
  return <div>{message}</div>;
}

export { Greeting, Message };

