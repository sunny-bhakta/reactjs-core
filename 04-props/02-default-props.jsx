// 02. Default Props
// Default values for props
// Using defaultProps or default parameters

// Using default parameters (recommended)
function Button({ text = 'Click me', onClick }) {
  return <button onClick={onClick}>{text}</button>;
}

// Using defaultProps (class components or legacy)
function ButtonLegacy({ text, onClick }) {
  return <button onClick={onClick}>{text}</button>;
}
ButtonLegacy.defaultProps = {
  text: 'Click me'
};

// Usage
function App() {
  return (
    <div>
      <Button /> {/* Uses default */}
      <Button text="Submit" /> {/* Overrides default */}
      <ButtonLegacy />
      <ButtonLegacy text="Cancel" />
    </div>
  );
}

export { Button, ButtonLegacy, App };

