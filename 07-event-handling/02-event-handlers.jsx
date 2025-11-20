// 02. Event Handlers
// camelCase naming (onClick, onChange)
// Pass functions, not function calls
// Binding in class components

// Functional component
function Button() {
  const handleClick = () => {
    alert('Clicked!');
  };
  
  return <button onClick={handleClick}>Click me</button>;
}

// Class component - binding required
class ButtonClass extends React.Component {
  constructor(props) {
    super(props);
    this.handleClick = this.handleClick.bind(this);
  }
  
  handleClick() {
    alert('Clicked!');
  }
  
  // Or use arrow function (no binding needed)
  handleClickArrow = () => {
    alert('Clicked!');
  }
  
  render() {
    return <button onClick={this.handleClick}>Click me</button>;
  }
}

export { Button, ButtonClass };

