// 03. PropTypes
// Type checking for props
// Runtime validation
// Development tool

import PropTypes from 'prop-types';

function UserProfile({ name, age, email, isActive }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Email: {email}</p>
      <p>Status: {isActive ? 'Active' : 'Inactive'}</p>
    </div>
  );
}

UserProfile.propTypes = {
  name: PropTypes.string.isRequired,
  age: PropTypes.number,
  email: PropTypes.string.isRequired,
  isActive: PropTypes.bool
};

// Usage
function App() {
  return (
    <UserProfile 
      name="John"
      age={30}
      email="john@example.com"
      isActive={true}
    />
  );
}

export { UserProfile, App };

