// 02. useEffect Hook
// Side effects in functional components
// Replaces lifecycle methods
// Dependency array for control

import React, { useState, useEffect } from 'react';

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  
  // Runs after every render
  useEffect(() => {
    document.title = `User ${userId}`;
  });
  
  // Runs only on mount
  useEffect(() => {
    fetch(`/api/users/${userId}`)
      .then(res => res.json())
      .then(data => setUser(data));
  }, []); // Empty dependency array
  
  // Runs when userId changes
  useEffect(() => {
    fetch(`/api/users/${userId}`)
      .then(res => res.json())
      .then(data => setUser(data));
  }, [userId]); // Dependency array
  
  // Cleanup function
  useEffect(() => {
    const timer = setInterval(() => {
      console.log('Timer tick');
    }, 1000);
    
    return () => clearInterval(timer); // Cleanup on unmount
  }, []);
  
  return user ? <div>{user.name}</div> : <div>Loading...</div>;
}

export default UserProfile;

