// 02. JSX Expressions
// Embedding JavaScript expressions with {}
// Conditional expressions
// Ternary operators

function Greeting({ name, age }) {
  const message = `Hello, ${name}!`;
  
  return (
    <div>
      <h1>{message}</h1>
      <p>You are {age} years old</p>
      <p>Next year you'll be {age + 1}</p>
      <p>{age >= 18 ? 'Adult' : 'Minor'}</p>
      <p>{age > 0 && `Age: ${age}`}</p>
    </div>
  );
}

export default Greeting;

