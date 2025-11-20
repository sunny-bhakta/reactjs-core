// 03. JSX Attributes
// camelCase naming convention
// className instead of class
// htmlFor instead of for

function Form() {
  return (
    <form className="my-form">
      <label htmlFor="email">Email:</label>
      <input 
        id="email"
        type="email"
        placeholder="Enter email"
        autoFocus={true}
        tabIndex={1}
      />
      <button type="submit" disabled={false}>
        Submit
      </button>
    </form>
  );
}

export default Form;

