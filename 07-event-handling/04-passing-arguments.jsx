// 04. Passing Arguments
// Arrow functions
// bind() method
// Higher-order functions

function ItemList({ items }) {
  // Using arrow function
  const handleClick = (id) => {
    console.log('Item clicked:', id);
  };
  
  // Using bind
  const handleDelete = function(id) {
    console.log('Item deleted:', id);
  };
  
  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>
          <span>{item.name}</span>
          <button onClick={() => handleClick(item.id)}>View</button>
          <button onClick={handleDelete.bind(null, item.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}

export default ItemList;

