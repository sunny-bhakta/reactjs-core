// 02. Accessibility Best Practices
// Semantic HTML
// ARIA attributes
// Keyboard navigation

// ❌ Bad: Not accessible
// function Button() {
//   return <div onClick={handleClick}>Click me</div>;
// }

// ✅ Good: Accessible
function Button({ children, onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={children}
      aria-disabled={disabled}
    >
      {children}
    </button>
  );
}

// ✅ Good: Keyboard navigation
function Modal({ isOpen, onClose, children }) {
  React.useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [isOpen, onClose]);
  
  if (!isOpen) return null;
  
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <h2 id="modal-title">Modal Title</h2>
      {children}
      <button onClick={onClose}>Close</button>
    </div>
  );
}

export { Button, Modal };

