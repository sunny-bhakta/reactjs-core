// 01. Synthetic Events
// React's wrapper around native events
// Cross-browser compatibility
// Event pooling (React 16 and earlier)

function Button() {
  const handleClick = (e) => {
    // e is a SyntheticEvent, not a native event
    console.log('Event type:', e.type);
    console.log('Target:', e.target);
    // Access native event with e.nativeEvent
  };
  
  return <button onClick={handleClick}>Click me</button>;
}

export default Button;

