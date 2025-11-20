// 03. Component Composition
// Building complex UIs from simple components
// Reusability and modularity

// Simple components
function Button({ children, onClick }) {
  return <button onClick={onClick}>{children}</button>;
}

function Card({ title, children }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      {children}
    </div>
  );
}

// Composed component
function App() {
  return (
    <Card title="Welcome">
      <Button onClick={() => alert('Clicked!')}>Click Me</Button>
    </Card>
  );
}

export { Button, Card, App };

