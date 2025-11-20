// 03. Logical && Operator
// Short-circuit evaluation
// Render or nothing

function Notification({ message, show }) {
  return (
    <div>
      {show && <div className="notification">{message}</div>}
      {message && <p>You have a message</p>}
    </div>
  );
}

// Be careful with falsy values
function ItemCount({ items }) {
  return (
    <div>
      {/* This won't render if items.length is 0 */}
      {items.length > 0 && <p>You have {items.length} items</p>}
    </div>
  );
}

export { Notification, ItemCount };

