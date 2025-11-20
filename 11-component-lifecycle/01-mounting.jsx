// 01. Mounting
// constructor()
// render()
// componentDidMount()

import React, { useState, useEffect } from 'react';

// Class component
class UserProfile extends React.Component {
  constructor(props) {
    super(props);
    this.state = { user: null };
    // Initialize state, bind methods
  }
  
  componentDidMount() {
    // Runs after component is mounted to DOM
    // Perfect for API calls, subscriptions, DOM manipulation
    fetch(`/api/users/${this.props.userId}`)
      .then(res => res.json())
      .then(user => this.setState({ user }));
  }
  
  render() {
    // Returns JSX
    if (!this.state.user) {
      return <div>Loading...</div>;
    }
    return <div>{this.state.user.name}</div>;
  }
}

// Equivalent with hooks
function UserProfileHooks({ userId }) {
  const [user, setUser] = useState(null);
  
  useEffect(() => {
    fetch(`/api/users/${userId}`)
      .then(res => res.json())
      .then(setUser);
  }, [userId]);
  
  if (!user) return <div>Loading...</div>;
  return <div>{user.name}</div>;
}

export { UserProfile, UserProfileHooks };

