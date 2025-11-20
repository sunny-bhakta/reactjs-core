// 04. JSX Children
// Nested elements
// String literals
// JavaScript expressions

function Card({ title, children }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      {/* Children can be elements, strings, or expressions */}
      {children}
    </div>
  );
}

function App() {
  return (
    <Card title="My Card">
      <p>This is child content</p>
      <button>Click me</button>
      {new Date().toLocaleString()}
    </Card>
  );
}

export { Card, App };

