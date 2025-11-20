// 01. Context API
// createContext()
// Provider and Consumer
// Avoiding prop drilling

import React, { createContext, useContext, useState } from 'react';

// Create context
const ThemeContext = createContext('light');
const UserContext = createContext(null);

// Provider component
function App() {
  const [theme, setTheme] = useState('light');
  const [user, setUser] = useState({ name: 'John', id: 1 });
  
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <UserContext.Provider value={{ user, setUser }}>
        <Toolbar />
      </UserContext.Provider>
    </ThemeContext.Provider>
  );
}

// Consumer component (using useContext hook)
function Toolbar() {
  return (
    <div>
      <ThemedButton />
      <UserProfile />
    </div>
  );
}

function ThemedButton() {
  const { theme, setTheme } = useContext(ThemeContext);
  
  return (
    <button
      style={{
        background: theme === 'dark' ? '#333' : '#fff',
        color: theme === 'dark' ? '#fff' : '#333'
      }}
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
    >
      Toggle Theme
    </button>
  );
}

function UserProfile() {
  const { user } = useContext(UserContext);
  return <div>Welcome, {user.name}!</div>;
}

export { App, Toolbar, ThemedButton, UserProfile };

