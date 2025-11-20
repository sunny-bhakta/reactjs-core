// 04. Higher-Order Components (HOCs)
// Functions that take a component and return a new component
// Used for code reuse and logic sharing

import React from 'react';

// HOC that adds loading functionality
function withLoading(Component) {
  return function WithLoadingComponent({ isLoading, ...props }) {
    if (isLoading) {
      return <div>Loading...</div>;
    }
    return <Component {...props} />;
  };
}

// Base component
const UserProfile = ({ name }) => <div>User: {name}</div>;

// Enhanced component
const UserProfileWithLoading = withLoading(UserProfile);

// Usage
function App() {
  return (
    <div>
      <UserProfileWithLoading isLoading={false} name="John" />
      <UserProfileWithLoading isLoading={true} name="Jane" />
    </div>
  );
}

export { withLoading, UserProfile, UserProfileWithLoading, App };

