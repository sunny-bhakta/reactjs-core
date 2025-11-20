// 04. Children Prop
// Special prop for component composition
// props.children contains nested content

function Container({ children, title }) {
  return (
    <div className="container">
      {title && <h2>{title}</h2>}
      {children}
    </div>
  );
}

function App() {
  return (
    <Container title="My Container">
      <p>This is child content</p>
      <button>Click me</button>
      {/* Multiple children */}
    </Container>
  );
}

// Children can be functions too
function Toggle({ children }) {
  const [isOn, setIsOn] = React.useState(false);
  
  return (
    <div>
      <button onClick={() => setIsOn(!isOn)}>Toggle</button>
      {typeof children === 'function' ? children(isOn) : children}
    </div>
  );
}

export { Container, App, Toggle };

