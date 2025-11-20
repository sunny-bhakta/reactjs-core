// 01. Functional Components
// JavaScript functions that return JSX
// Modern, preferred approach
// Simpler and easier to test

// Basic functional component
function Welcome(props) {
  return <h1>Hello, {props.name}!</h1>;
}

// Arrow function component
const WelcomeArrow = (props) => {
  return <h1>Hello, {props.name}!</h1>;
};

// With destructuring
const WelcomeDestructured = ({ name, age }) => {
  return (
    <div>
      <h1>Hello, {name}!</h1>
      <p>You are {age} years old</p>
    </div>
  );
};

export { Welcome, WelcomeArrow, WelcomeDestructured };

