// 03. Event Object
// SyntheticEvent object
// event.preventDefault()
// event.stopPropagation()

function Form() {
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent form submission
    console.log('Form submitted');
  };
  
  const handleClick = (e) => {
    e.stopPropagation(); // Stop event bubbling
    console.log('Button clicked');
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input type="text" />
      <button type="submit" onClick={handleClick}>Submit</button>
    </form>
  );
}

export default Form;

