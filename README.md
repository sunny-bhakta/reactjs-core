# React.js Concepts

A comprehensive guide to all React.js concepts and features.

## Table of Contents

1. [Core Concepts](#core-concepts)
2. [Components](#components)
3. [JSX](#jsx)
4. [Props](#props)
5. [State](#state)
6. [Hooks](#hooks)
7. [Event Handling](#event-handling)
8. [Conditional Rendering](#conditional-rendering)
9. [Lists and Keys](#lists-and-keys)
10. [Forms](#forms)
11. [Component Lifecycle](#component-lifecycle)
12. [Advanced Concepts](#advanced-concepts)
13. [Performance Optimization](#performance-optimization)
14. [Testing](#testing)
15. [Best Practices](#best-practices)

---

## Core Concepts

### 1. What is React?
- JavaScript library for building user interfaces
- Component-based architecture
- Declarative programming paradigm
- Virtual DOM for efficient updates

**Example:**
```jsx
// React allows you to describe UI declaratively
function App() {
  return <h1>Hello, React!</h1>;
}
```

### 2. React Elements
- Immutable objects describing what you want to see on the screen
- Created using `React.createElement()` or JSX

**Example:**
```jsx
// JSX (recommended)
const element = <h1>Hello, World!</h1>;

// Equivalent using React.createElement()
const element = React.createElement('h1', null, 'Hello, World!');

// Elements are immutable - you create new ones to update UI
function tick() {
  const element = (
    <div>
      <h1>Hello, world!</h1>
      <h2>It is {new Date().toLocaleTimeString()}.</h2>
    </div>
  );
  ReactDOM.render(element, document.getElementById('root'));
}
setInterval(tick, 1000);
```

### 3. Virtual DOM
- In-memory representation of the real DOM
- React compares virtual DOM trees to determine changes
- Efficient updates through reconciliation

**Example:**
```jsx
// React creates a virtual representation
// When state changes, React compares old vs new virtual DOM
// Only updates what changed in the real DOM

function Counter() {
  const [count, setCount] = useState(0);
  
  // React efficiently updates only the changed parts
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
```

---

## Components

### 1. Functional Components
- JavaScript functions that return JSX
- Modern, preferred approach
- Simpler and easier to test

```jsx
function Welcome(props) {
  return <h1>Hello, {props.name}!</h1>;
}
```

### 2. Class Components
- ES6 classes extending `React.Component`
- Can use lifecycle methods
- Can have local state

```jsx
class Welcome extends React.Component {
  render() {
    return <h1>Hello, {this.props.name}!</h1>;
  }
}
```

### 3. Component Composition
- Building complex UIs from simple components
- Reusability and modularity
- Props drilling vs Context API

**Example:**
```jsx
// Simple components
function Button({ children, onClick }) {
  return <button onClick={onClick}>{children}</button>;
}

function Card({ title, children }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      {children}
    </div>
  );
}

// Composed component
function App() {
  return (
    <Card title="Welcome">
      <Button onClick={() => alert('Clicked!')}>Click Me</Button>
    </Card>
  );
}
```

### 4. Higher-Order Components (HOCs)
- Functions that take a component and return a new component
- Used for code reuse and logic sharing

**Example:**
```jsx
// HOC that adds loading functionality
function withLoading(Component) {
  return function WithLoadingComponent({ isLoading, ...props }) {
    if (isLoading) {
      return <div>Loading...</div>;
    }
    return <Component {...props} />;
  };
}

// Usage
const UserProfile = ({ name }) => <div>User: {name}</div>;
const UserProfileWithLoading = withLoading(UserProfile);

function App() {
  return <UserProfileWithLoading isLoading={false} name="John" />;
}
```

### 5. Render Props
- Technique for sharing code between components
- Component receives a function as a prop

**Example:**
```jsx
// Component with render prop
function Mouse({ render }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  
  return render(position);
}

// Usage
function App() {
  return (
    <Mouse
      render={({ x, y }) => (
        <div>
          Mouse position: {x}, {y}
        </div>
      )}
    />
  );
}
```

---

## JSX

### 1. JSX Syntax
- JavaScript XML extension
- Syntactic sugar for `React.createElement()`
- Must return a single root element (or Fragment)

**Example:**
```jsx
// Single root element
function App() {
  return (
    <div>
      <h1>Title</h1>
      <p>Content</p>
    </div>
  );
}

// Using Fragment (no wrapper element)
function App() {
  return (
    <>
      <h1>Title</h1>
      <p>Content</p>
    </>
  );
}
```

### 2. JSX Expressions
- Embedding JavaScript expressions with `{}`
- Conditional expressions
- Ternary operators

**Example:**
```jsx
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
```

### 3. JSX Attributes
- camelCase naming convention
- `className` instead of `class`
- `htmlFor` instead of `for`

**Example:**
```jsx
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
```

### 4. JSX Children
- Nested elements
- String literals
- JavaScript expressions

**Example:**
```jsx
function Card({ title, children }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      {/* Children can be elements, strings, or expressions */}
      {children}
    </div>
  );
}

function App() {
  return (
    <Card title="My Card">
      <p>This is child content</p>
      <button>Click me</button>
      {new Date().toLocaleString()}
    </Card>
  );
}
```

---

## Props

### 1. Passing Props
- Data passed from parent to child components
- Read-only (immutable)
- Unidirectional data flow

**Example:**
```jsx
// Child component
function UserCard({ name, email, age }) {
  return (
    <div>
      <h3>{name}</h3>
      <p>Email: {email}</p>
      <p>Age: {age}</p>
    </div>
  );
}

// Parent component
function App() {
  const user = {
    name: 'John Doe',
    email: 'john@example.com',
    age: 30
  };
  
  return (
    <UserCard 
      name={user.name}
      email={user.email}
      age={user.age}
    />
  );
}
```

### 2. Default Props
- Default values for props
- Using `defaultProps` or default parameters

**Example:**
```jsx
// Using default parameters (recommended)
function Button({ text = 'Click me', onClick }) {
  return <button onClick={onClick}>{text}</button>;
}

// Using defaultProps (class components or legacy)
function Button({ text, onClick }) {
  return <button onClick={onClick}>{text}</button>;
}
Button.defaultProps = {
  text: 'Click me'
};

// Usage
<Button /> {/* Uses default */}
<Button text="Submit" /> {/* Overrides default */}
```

### 3. PropTypes
- Type checking for props
- Runtime validation
- Development tool

**Example:**
```jsx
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
<UserProfile 
  name="John"
  age={30}
  email="john@example.com"
  isActive={true}
/>
```

### 4. Children Prop
- Special prop for component composition
- `props.children` contains nested content

**Example:**
```jsx
function Container({ children, title }) {
  return (
    <div className="container">
      {title && <h2>{title}</h2>}
      {children}
    </div>
  );
}

function App() {
  return (
    <Container title="My Container">
      <p>This is child content</p>
      <button>Click me</button>
      {/* Multiple children */}
    </Container>
  );
}

// Children can be functions too
function Toggle({ children }) {
  const [isOn, setIsOn] = useState(false);
  
  return (
    <div>
      <button onClick={() => setIsOn(!isOn)}>Toggle</button>
      {typeof children === 'function' ? children(isOn) : children}
    </div>
  );
}
```

---

## State

### 1. Component State
- Local data that can change over time
- Triggers re-renders when updated
- Managed with `useState` hook or `this.state`

**Example:**
```jsx
// Functional component with useState
function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

// Class component with this.state
class Counter extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }
  
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          Increment
        </button>
      </div>
    );
  }
}
```

### 2. State Updates
- Asynchronous updates
- Batching of state updates
- Functional updates for dependent state

**Example:**
```jsx
function Counter() {
  const [count, setCount] = useState(0);
  
  // Multiple state updates are batched
  const handleClick = () => {
    setCount(count + 1);
    setCount(count + 1); // Uses previous count value
    // Result: count increases by 1, not 2
  };
  
  // Functional update for dependent state
  const handleIncrement = () => {
    setCount(prevCount => prevCount + 1);
    setCount(prevCount => prevCount + 1); // Uses previous state
    // Result: count increases by 2
  };
  
  // Updating object state
  const [user, setUser] = useState({ name: 'John', age: 30 });
  
  const updateAge = () => {
    setUser(prevUser => ({
      ...prevUser,
      age: prevUser.age + 1
    }));
  };
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={handleClick}>Click (batched)</button>
      <button onClick={handleIncrement}>Increment (functional)</button>
    </div>
  );
}
```

### 3. Lifting State Up
- Moving state to common ancestor
- Sharing state between components
- Single source of truth

**Example:**
```jsx
// State lifted to parent
function TemperatureInput({ temperature, scale, onTemperatureChange }) {
  return (
    <div>
      <label>
        Enter temperature in {scale}:
        <input
          value={temperature}
          onChange={(e) => onTemperatureChange(e.target.value)}
        />
      </label>
    </div>
  );
}

function App() {
  const [celsius, setCelsius] = useState('');
  const [fahrenheit, setFahrenheit] = useState('');
  
  const handleCelsiusChange = (value) => {
    setCelsius(value);
    setFahrenheit(value ? (parseFloat(value) * 9/5 + 32).toString() : '');
  };
  
  const handleFahrenheitChange = (value) => {
    setFahrenheit(value);
    setCelsius(value ? ((parseFloat(value) - 32) * 5/9).toString() : '');
  };
  
  return (
    <div>
      <TemperatureInput
        scale="Celsius"
        temperature={celsius}
        onTemperatureChange={handleCelsiusChange}
      />
      <TemperatureInput
        scale="Fahrenheit"
        temperature={fahrenheit}
        onTemperatureChange={handleFahrenheitChange}
      />
    </div>
  );
}
```

### 4. State Management
- Local state vs global state
- Context API
- State management libraries (Redux, Zustand, etc.)

**Example:**
```jsx
// Local state (component-level)
function LocalCounter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}

// Global state with Context API
const CountContext = createContext();

function CountProvider({ children }) {
  const [count, setCount] = useState(0);
  return (
    <CountContext.Provider value={{ count, setCount }}>
      {children}
    </CountContext.Provider>
  );
}

function Counter() {
  const { count, setCount } = useContext(CountContext);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

---

## Hooks

### 1. useState
- Add state to functional components
- Returns state value and setter function
- Can be used multiple times

**Example:**
```jsx
function Form() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState(0);
  
  return (
    <form>
      <input 
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
      />
      <input 
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <input 
        type="number"
        value={age}
        onChange={(e) => setAge(Number(e.target.value))}
        placeholder="Age"
      />
    </form>
  );
}
```

### 2. useEffect
- Side effects in functional components
- Replaces lifecycle methods
- Dependency array for control

**Example:**
```jsx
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
```

### 3. useContext
- Access React Context values
- Avoids prop drilling
- Consumes context created by `createContext`

**Example:**
```jsx
const ThemeContext = createContext('light');

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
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
```

### 4. useReducer
- Alternative to `useState`
- Complex state logic
- Reducer pattern

**Example:**
```jsx
const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    case 'reset':
      return initialState;
    default:
      throw new Error();
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, initialState);
  
  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'increment' })}>+</button>
      <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
      <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
    </div>
  );
}
```

### 5. useMemo
- Memoize expensive calculations
- Performance optimization
- Dependency array

**Example:**
```jsx
function ExpensiveComponent({ items, filter }) {
  // Expensive calculation - only recomputes when items or filter changes
  const filteredItems = useMemo(() => {
    return items.filter(item => 
      item.name.toLowerCase().includes(filter.toLowerCase())
    );
  }, [items, filter]);
  
  // Without useMemo, this would run on every render
  const sortedItems = useMemo(() => {
    return [...filteredItems].sort((a, b) => a.name.localeCompare(b.name));
  }, [filteredItems]);
  
  return (
    <ul>
      {sortedItems.map(item => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
}
```

### 6. useCallback
- Memoize callback functions
- Prevents unnecessary re-renders
- Dependency array

**Example:**
```jsx
function Parent() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  
  // Memoized callback - only changes when count changes
  const handleClick = useCallback(() => {
    setCount(count + 1);
  }, [count]);
  
  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <Child onClick={handleClick} />
    </div>
  );
}

// Child won't re-render when name changes, only when handleClick changes
const Child = React.memo(({ onClick }) => {
  console.log('Child rendered');
  return <button onClick={onClick}>Click me</button>;
});
```

### 7. useRef
- Access DOM elements directly
- Store mutable values
- Doesn't trigger re-renders

**Example:**
```jsx
function TextInput() {
  const inputRef = useRef(null);
  
  const focusInput = () => {
    inputRef.current.focus();
  };
  
  return (
    <div>
      <input ref={inputRef} type="text" />
      <button onClick={focusInput}>Focus Input</button>
    </div>
  );
}

// Storing mutable values
function Timer() {
  const [count, setCount] = useState(0);
  const intervalRef = useRef(null);
  
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCount(c => c + 1);
    }, 1000);
    
    return () => clearInterval(intervalRef.current);
  }, []);
  
  return <div>Count: {count}</div>;
}
```

### 8. useImperativeHandle
- Customize instance value exposed to parent
- Used with `forwardRef`

**Example:**
```jsx
const FancyInput = forwardRef((props, ref) => {
  const inputRef = useRef();
  
  useImperativeHandle(ref, () => ({
    focus: () => {
      inputRef.current.focus();
    },
    clear: () => {
      inputRef.current.value = '';
    }
  }));
  
  return <input ref={inputRef} {...props} />;
});

function Parent() {
  const inputRef = useRef();
  
  return (
    <div>
      <FancyInput ref={inputRef} />
      <button onClick={() => inputRef.current.focus()}>Focus</button>
      <button onClick={() => inputRef.current.clear()}>Clear</button>
    </div>
  );
}
```

### 9. useLayoutEffect
- Synchronous version of `useEffect`
- Runs before browser paint
- Use for DOM measurements

**Example:**
```jsx
function Tooltip({ children, text }) {
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const tooltipRef = useRef();
  
  useLayoutEffect(() => {
    // Measure DOM before browser paints
    const rect = tooltipRef.current.getBoundingClientRect();
    setPosition({
      top: rect.top + window.scrollY,
      left: rect.left + window.scrollX
    });
  }, [text]);
  
  return (
    <div ref={tooltipRef} style={{ position: 'absolute', ...position }}>
      {text}
    </div>
  );
}
```

### 10. useDebugValue
- Display custom label in React DevTools
- Only works in custom hooks

**Example:**
```jsx
function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);
  
  useDebugValue(count > 10 ? 'Count is High' : 'Count is Low');
  
  return [count, setCount];
}

function Counter() {
  const [count, setCount] = useCounter(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

### 11. Custom Hooks
- Extract component logic into reusable functions
- Must start with "use"
- Can use other hooks

**Example:**
```jsx
// Custom hook for API data fetching
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    setLoading(true);
    fetch(url)
      .then(res => res.json())
      .then(data => {
        setData(data);
        setError(null);
      })
      .catch(err => setError(err))
      .finally(() => setLoading(false));
  }, [url]);
  
  return { data, loading, error };
}

// Usage
function UserProfile({ userId }) {
  const { data: user, loading, error } = useFetch(`/api/users/${userId}`);
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  return <div>{user.name}</div>;
}

// Custom hook for local storage
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });
  
  const setValue = (value) => {
    try {
      setStoredValue(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(error);
    }
  };
  
  return [storedValue, setValue];
}
```

---

## Event Handling

### 1. Synthetic Events
- React's wrapper around native events
- Cross-browser compatibility
- Event pooling (React 16 and earlier)

**Example:**
```jsx
function Button() {
  const handleClick = (e) => {
    // e is a SyntheticEvent, not a native event
    console.log('Event type:', e.type);
    console.log('Target:', e.target);
    // Access native event with e.nativeEvent
  };
  
  return <button onClick={handleClick}>Click me</button>;
}
```

### 2. Event Handlers
- camelCase naming (`onClick`, `onChange`)
- Pass functions, not function calls
- Binding in class components

**Example:**
```jsx
// Functional component
function Button() {
  const handleClick = () => {
    alert('Clicked!');
  };
  
  return <button onClick={handleClick}>Click me</button>;
}

// Class component - binding required
class Button extends React.Component {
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
```

### 3. Event Object
- SyntheticEvent object
- `event.preventDefault()`
- `event.stopPropagation()`

**Example:**
```jsx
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
```

### 4. Passing Arguments
- Arrow functions
- `bind()` method
- Higher-order functions

**Example:**
```jsx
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
```

---

## Conditional Rendering

### 1. if/else Statements
- Traditional conditional logic
- Early returns
- Guard clauses

**Example:**
```jsx
function Greeting({ isLoggedIn, user }) {
  // Early return
  if (!isLoggedIn) {
    return <div>Please log in</div>;
  }
  
  // Guard clause
  if (!user) {
    return <div>Loading user...</div>;
  }
  
  return <div>Welcome, {user.name}!</div>;
}

// if/else in JSX
function Message({ count }) {
  let message;
  if (count === 0) {
    message = <p>No items</p>;
  } else if (count === 1) {
    message = <p>One item</p>;
  } else {
    message = <p>{count} items</p>;
  }
  
  return <div>{message}</div>;
}
```

### 2. Ternary Operator
- Inline conditional rendering
- `condition ? true : false`

**Example:**
```jsx
function UserStatus({ isOnline }) {
  return (
    <div>
      <span>{isOnline ? 'Online' : 'Offline'}</span>
      {isOnline ? (
        <div className="online-indicator">🟢</div>
      ) : (
        <div className="offline-indicator">🔴</div>
      )}
    </div>
  );
}

// Nested ternary (use sparingly)
function Status({ status }) {
  return (
    <div>
      {status === 'loading' ? 'Loading...' : 
       status === 'error' ? 'Error occurred' : 
       'Success'}
    </div>
  );
}
```

### 3. Logical && Operator
- Short-circuit evaluation
- Render or nothing

**Example:**
```jsx
function Notification({ message, show }) {
  return (
    <div>
      {show && <div className="notification">{message}</div>}
      {message && <p>You have a message</p>}
    </div>
  );
}

// Be careful with falsy values
function ItemCount({ items }) {
  return (
    <div>
      {/* This won't render if items.length is 0 */}
      {items.length > 0 && <p>You have {items.length} items</p>}
    </div>
  );
}
```

### 4. Switch Statements
- Multiple conditions
- Component switching

**Example:**
```jsx
function StatusMessage({ status }) {
  const getMessage = () => {
    switch (status) {
      case 'loading':
        return <div>Loading...</div>;
      case 'success':
        return <div>Operation successful!</div>;
      case 'error':
        return <div>An error occurred</div>;
      default:
        return <div>Unknown status</div>;
    }
  };
  
  return <div>{getMessage()}</div>;
}

// Component switching
function Page({ page }) {
  switch (page) {
    case 'home':
      return <HomePage />;
    case 'about':
      return <AboutPage />;
    case 'contact':
      return <ContactPage />;
    default:
      return <NotFoundPage />;
  }
}
```

---

## Lists and Keys

### 1. Rendering Lists
- `map()` function
- Array of elements
- Dynamic lists

**Example:**
```jsx
function NumberList({ numbers }) {
  const listItems = numbers.map(number => (
    <li key={number.toString()}>{number}</li>
  ));
  
  return <ul>{listItems}</ul>;
}

// Inline map
function TodoList({ todos }) {
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          <span>{todo.text}</span>
          <button>Delete</button>
        </li>
      ))}
    </ul>
  );
}

// Filtering and mapping
function ActiveTodos({ todos }) {
  return (
    <ul>
      {todos
        .filter(todo => !todo.completed)
        .map(todo => (
          <li key={todo.id}>{todo.text}</li>
        ))
      }
    </ul>
  );
}
```

### 2. Keys
- Unique identifiers for list items
- Help React identify changes
- Should be stable and unique

**Example:**
```jsx
// Good: Using unique ID
function UserList({ users }) {
  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

// Acceptable: Using index (only if list is static)
function StaticList({ items }) {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

// Bad: Using index for dynamic lists
function BadExample({ items }) {
  // Don't do this if items can be reordered, added, or removed
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{item.name}</li>
      ))}
    </ul>
  );
}
```

### 3. Key Best Practices
- Use stable IDs when possible
- Avoid array indices (unless list is static)
- Keys should be unique among siblings

**Example:**
```jsx
// Best practice: Stable, unique keys
const todos = [
  { id: 1, text: 'Learn React', completed: false },
  { id: 2, text: 'Build app', completed: false },
  { id: 3, text: 'Deploy', completed: false }
];

function TodoList({ todos }) {
  return (
    <ul>
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}

// Keys in nested components
function Blog({ posts }) {
  return (
    <div>
      {posts.map(post => (
        <article key={post.id}>
          <h2>{post.title}</h2>
          <ul>
            {post.comments.map(comment => (
              <li key={comment.id}>{comment.text}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
```

---

## Forms

### 1. Controlled Components
- Form data handled by React state
- Single source of truth
- `value` and `onChange` props

**Example:**
```jsx
function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form data:', formData);
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Name"
      />
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Email"
      />
      <textarea
        name="message"
        value={formData.message}
        onChange={handleChange}
        placeholder="Message"
      />
      <button type="submit">Submit</button>
    </form>
  );
}
```

### 2. Uncontrolled Components
- Form data handled by DOM
- `ref` to access form values
- Less React code

**Example:**
```jsx
function ContactForm() {
  const nameRef = useRef();
  const emailRef = useRef();
  const messageRef = useRef();
  
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = {
      name: nameRef.current.value,
      email: emailRef.current.value,
      message: messageRef.current.value
    };
    console.log('Form data:', formData);
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input ref={nameRef} type="text" placeholder="Name" />
      <input ref={emailRef} type="email" placeholder="Email" />
      <textarea ref={messageRef} placeholder="Message" />
      <button type="submit">Submit</button>
    </form>
  );
}

// Using FormData API
function SimpleForm() {
  const formRef = useRef();
  
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(formRef.current);
    const data = Object.fromEntries(formData);
    console.log(data);
  };
  
  return (
    <form ref={formRef} onSubmit={handleSubmit}>
      <input name="name" />
      <input name="email" type="email" />
      <button type="submit">Submit</button>
    </form>
  );
}
```

### 3. Form Validation
- Client-side validation
- Error messages
- Validation libraries

**Example:**
```jsx
function ValidatedForm() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  
  const validate = () => {
    const newErrors = {};
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log('Form is valid:', formData);
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
        />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>
      <div>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Password"
        />
        {errors.password && <span className="error">{errors.password}</span>}
      </div>
      <button type="submit">Submit</button>
    </form>
  );
}
```

### 4. Form Libraries
- Formik
- React Hook Form
- React Final Form

**Example with React Hook Form:**
```jsx
import { useForm } from 'react-hook-form';

function HookFormExample() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  
  const onSubmit = (data) => {
    console.log(data);
  };
  
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input
        {...register('email', {
          required: 'Email is required',
          pattern: {
            value: /\S+@\S+\.\S+/,
            message: 'Email is invalid'
          }
        })}
        placeholder="Email"
      />
      {errors.email && <span>{errors.email.message}</span>}
      
      <input
        type="password"
        {...register('password', {
          required: 'Password is required',
          minLength: {
            value: 8,
            message: 'Password must be at least 8 characters'
          }
        })}
        placeholder="Password"
      />
      {errors.password && <span>{errors.password.message}</span>}
      
      <button type="submit">Submit</button>
    </form>
  );
}
```

---

## Component Lifecycle

### 1. Mounting
- `constructor()`
- `render()`
- `componentDidMount()`

**Example:**
```jsx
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
function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  
  useEffect(() => {
    fetch(`/api/users/${userId}`)
      .then(res => res.json())
      .then(setUser);
  }, [userId]);
  
  if (!user) return <div>Loading...</div>;
  return <div>{user.name}</div>;
}
```

### 2. Updating
- `componentDidUpdate()`
- `shouldComponentUpdate()`
- `getSnapshotBeforeUpdate()`

**Example:**
```jsx
class UserProfile extends React.Component {
  componentDidUpdate(prevProps, prevState) {
    // Runs after update
    if (prevProps.userId !== this.props.userId) {
      // Fetch new user when userId changes
      this.fetchUser(this.props.userId);
    }
  }
  
  shouldComponentUpdate(nextProps, nextState) {
    // Return false to prevent re-render
    return nextProps.userId !== this.props.userId ||
           nextState.user !== this.state.user;
  }
  
  getSnapshotBeforeUpdate(prevProps, prevState) {
    // Capture info before DOM updates
    if (prevProps.list.length < this.props.list.length) {
      const list = this.listRef.current;
      return list.scrollHeight - list.scrollTop;
    }
    return null;
  }
  
  componentDidUpdate(prevProps, prevState, snapshot) {
    // Use snapshot to restore scroll position
    if (snapshot !== null) {
      const list = this.listRef.current;
      list.scrollTop = list.scrollHeight - snapshot;
    }
  }
}
```

### 3. Unmounting
- `componentWillUnmount()`
- Cleanup operations

**Example:**
```jsx
class Timer extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
    this.intervalId = null;
  }
  
  componentDidMount() {
    this.intervalId = setInterval(() => {
      this.setState(prev => ({ count: prev.count + 1 }));
    }, 1000);
  }
  
  componentWillUnmount() {
    // Cleanup: clear intervals, remove listeners, cancel requests
    clearInterval(this.intervalId);
  }
  
  render() {
    return <div>Count: {this.state.count}</div>;
  }
}

// Equivalent with hooks
function Timer() {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    const intervalId = setInterval(() => {
      setCount(c => c + 1);
    }, 1000);
    
    // Cleanup function
    return () => clearInterval(intervalId);
  }, []);
  
  return <div>Count: {count}</div>;
}
```

### 4. Error Handling
- `componentDidCatch()`
- Error boundaries
- `static getDerivedStateFromError()`

**Example:**
```jsx
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  
  static getDerivedStateFromError(error) {
    // Update state to show fallback UI
    return { hasError: true };
  }
  
  componentDidCatch(error, errorInfo) {
    // Log error to error reporting service
    console.error('Error caught:', error, errorInfo);
    this.setState({ error });
  }
  
  render() {
    if (this.state.hasError) {
      return (
        <div>
          <h2>Something went wrong.</h2>
          <details>
            {this.state.error && this.state.error.toString()}
          </details>
        </div>
      );
    }
    
    return this.props.children;
  }
}

// Usage
function App() {
  return (
    <ErrorBoundary>
      <MyComponent />
    </ErrorBoundary>
  );
}
```

---

## Advanced Concepts

### 1. Context API
- `createContext()`
- `Provider` and `Consumer`
- Avoiding prop drilling

**Example:**
```jsx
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

// Using Consumer component (alternative approach)
function ThemedButtonOld() {
  return (
    <ThemeContext.Consumer>
      {({ theme, setTheme }) => (
        <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          Toggle Theme
        </button>
      )}
    </ThemeContext.Consumer>
  );
}
```

### 2. Refs
- `createRef()`
- `useRef()` hook
- `forwardRef()`
- Accessing DOM elements

**Example:**
```jsx
// useRef for DOM access
function TextInput() {
  const inputRef = useRef(null);
  
  const focusInput = () => {
    inputRef.current.focus();
  };
  
  useEffect(() => {
    // Auto-focus on mount
    inputRef.current?.focus();
  }, []);
  
  return (
    <div>
      <input ref={inputRef} type="text" />
      <button onClick={focusInput}>Focus Input</button>
    </div>
  );
}

// createRef (class components)
class TextInputClass extends React.Component {
  constructor(props) {
    super(props);
    this.inputRef = React.createRef();
  }
  
  focusInput = () => {
    this.inputRef.current.focus();
  }
  
  render() {
    return (
      <div>
        <input ref={this.inputRef} type="text" />
        <button onClick={this.focusInput}>Focus</button>
      </div>
    );
  }
}

// forwardRef - passing refs to child components
const FancyInput = forwardRef((props, ref) => {
  return <input ref={ref} className="fancy-input" {...props} />;
});

function Parent() {
  const inputRef = useRef();
  
  return (
    <div>
      <FancyInput ref={inputRef} />
      <button onClick={() => inputRef.current.focus()}>Focus</button>
    </div>
  );
}

// useRef for storing mutable values
function Timer() {
  const [count, setCount] = useState(0);
  const intervalRef = useRef(null);
  
  const startTimer = () => {
    intervalRef.current = setInterval(() => {
      setCount(c => c + 1);
    }, 1000);
  };
  
  const stopTimer = () => {
    clearInterval(intervalRef.current);
  };
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={startTimer}>Start</button>
      <button onClick={stopTimer}>Stop</button>
    </div>
  );
}
```

### 3. Portals
- `ReactDOM.createPortal()`
- Render children outside DOM hierarchy
- Modals, tooltips, etc.

**Example:**
```jsx
function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;
  
  return ReactDOM.createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose}>Close</button>
        {children}
      </div>
    </div>,
    document.body // Render to body instead of parent
  );
}

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  return (
    <div>
      <button onClick={() => setIsModalOpen(true)}>Open Modal</button>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h2>Modal Title</h2>
        <p>Modal content goes here</p>
      </Modal>
    </div>
  );
}

// Tooltip using portal
function Tooltip({ children, text }) {
  const [isVisible, setIsVisible] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const triggerRef = useRef();
  
  const handleMouseEnter = () => {
    const rect = triggerRef.current.getBoundingClientRect();
    setPosition({
      top: rect.bottom + window.scrollY,
      left: rect.left + window.scrollX
    });
    setIsVisible(true);
  };
  
  return (
    <>
      <span
        ref={triggerRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => setIsVisible(false)}
      >
        {children}
      </span>
      {isVisible && ReactDOM.createPortal(
        <div
          className="tooltip"
          style={{ position: 'absolute', top: position.top, left: position.left }}
        >
          {text}
        </div>,
        document.body
      )}
    </>
  );
}
```

### 4. Error Boundaries
- Catch JavaScript errors
- Display fallback UI
- Class components only (or libraries)

**Example:**
```jsx
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }
  
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  
  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    this.setState({
      error,
      errorInfo
    });
    // Log to error reporting service
  }
  
  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <h2>Something went wrong</h2>
          <details style={{ whiteSpace: 'pre-wrap' }}>
            {this.state.error && this.state.error.toString()}
            <br />
            {this.state.errorInfo.componentStack}
          </details>
          <button onClick={() => this.setState({ hasError: false })}>
            Try Again
          </button>
        </div>
      );
    }
    
    return this.props.children;
  }
}

// Usage
function App() {
  return (
    <ErrorBoundary>
      <UserProfile />
      <ProductList />
    </ErrorBoundary>
  );
}

// Component that might throw error
function UserProfile({ userId }) {
  if (!userId) {
    throw new Error('User ID is required');
  }
  return <div>User Profile</div>;
}
```

### 5. Code Splitting
- `React.lazy()`
- `Suspense`
- Dynamic imports
- Route-based code splitting

**Example:**
```jsx
// Lazy load a component
const LazyComponent = React.lazy(() => import('./LazyComponent'));

function App() {
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <LazyComponent />
      </Suspense>
    </div>
  );
}

// Route-based code splitting
import { BrowserRouter, Routes, Route } from 'react-router-dom';

const Home = React.lazy(() => import('./pages/Home'));
const About = React.lazy(() => import('./pages/About'));
const Contact = React.lazy(() => import('./pages/Contact'));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div>Loading page...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

// Dynamic import with named exports
const { ComponentA, ComponentB } = React.lazy(() =>
  import('./components').then(module => ({
    default: () => <div>{module.ComponentA}</div>
  }))
);
```

### 6. Fragments
- `<>...</>` or `<React.Fragment>`
- Group elements without wrapper
- Key prop support

**Example:**
```jsx
// Short syntax (no keys)
function List() {
  return (
    <>
      <li>Item 1</li>
      <li>Item 2</li>
      <li>Item 3</li>
    </>
  );
}

// Full syntax (supports keys)
function Table() {
  return (
    <table>
      <tbody>
        {items.map(item => (
          <React.Fragment key={item.id}>
            <tr>
              <td>{item.name}</td>
            </tr>
            <tr>
              <td>{item.description}</td>
            </tr>
          </React.Fragment>
        ))}
      </tbody>
    </table>
  );
}

// Avoiding wrapper divs
function Columns() {
  return (
    <React.Fragment>
      <td>Column 1</td>
      <td>Column 2</td>
      <td>Column 3</td>
    </React.Fragment>
  );
}
```

### 7. Strict Mode
- Development tool
- Identifies potential problems
- Double-invokes functions

**Example:**
```jsx
// Enable Strict Mode
function App() {
  return (
    <React.StrictMode>
      <div>
        <ComponentOne />
        <ComponentTwo />
      </div>
    </React.StrictMode>
  );
}

// Strict Mode helps identify:
// - Unsafe lifecycle methods
// - Legacy string ref API usage
// - Deprecated findDOMNode usage
// - Unexpected side effects
// - Legacy context API

// Example: Strict Mode will double-invoke functions to detect side effects
function Component() {
  useEffect(() => {
    // This will run twice in development (Strict Mode)
    // to help detect side effects
    console.log('Effect ran');
    
    return () => {
      console.log('Cleanup ran');
    };
  }, []);
  
  return <div>Component</div>;
}
```

### 8. Concurrent Features
- Concurrent rendering
- `startTransition()`
- `useTransition()`
- `useDeferredValue()`

**Example:**
```jsx
import { startTransition, useTransition, useDeferredValue } from 'react';

// useTransition - mark updates as non-urgent
function SearchResults({ query }) {
  const [isPending, startTransition] = useTransition();
  const [results, setResults] = useState([]);
  
  useEffect(() => {
    startTransition(() => {
      // This update is marked as non-urgent
      fetchResults(query).then(setResults);
    });
  }, [query]);
  
  return (
    <div>
      {isPending && <div>Loading...</div>}
      {results.map(result => (
        <div key={result.id}>{result.title}</div>
      ))}
    </div>
  );
}

// useDeferredValue - defer a value update
function ProductList({ products }) {
  const deferredProducts = useDeferredValue(products);
  
  return (
    <ul>
      {deferredProducts.map(product => (
        <li key={product.id}>{product.name}</li>
      ))}
    </ul>
  );
}

// startTransition (standalone)
function App() {
  const [input, setInput] = useState('');
  const [list, setList] = useState([]);
  
  const handleChange = (e) => {
    setInput(e.target.value); // Urgent update
    
    startTransition(() => {
      // Non-urgent update
      setList(Array.from({ length: 10000 }, (_, i) => `Item ${i}`));
    });
  };
  
  return (
    <div>
      <input value={input} onChange={handleChange} />
      {list.map(item => <div key={item}>{item}</div>)}
    </div>
  );
}
```

### 9. Server Components
- React Server Components (RSC)
- Server-side rendering
- Zero client-side JavaScript

**Example:**
```jsx
// Server Component (Next.js 13+ App Router)
// app/page.js
async function Page() {
  // This runs on the server
  const data = await fetch('https://api.example.com/data');
  const posts = await data.json();
  
  return (
    <div>
      <h1>Server Component</h1>
      {posts.map(post => (
        <article key={post.id}>
          <h2>{post.title}</h2>
          <p>{post.content}</p>
        </article>
      ))}
    </div>
  );
}

// Client Component (marked with 'use client')
'use client';

import { useState } from 'react';

function InteractiveComponent() {
  const [count, setCount] = useState(0);
  
  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}
```

### 10. Suspense
- Declarative loading states
- Data fetching
- Code splitting

**Example:**
```jsx
// Suspense for code splitting
const LazyComponent = React.lazy(() => import('./LazyComponent'));

function App() {
  return (
    <Suspense fallback={<div>Loading component...</div>}>
      <LazyComponent />
    </Suspense>
  );
}

// Suspense with data fetching (React 18)
function UserProfile({ userId }) {
  const user = use(fetchUser(userId)); // use() is a React hook for promises
  
  return <div>{user.name}</div>;
}

function App() {
  return (
    <Suspense fallback={<div>Loading user...</div>}>
      <UserProfile userId={1} />
    </Suspense>
  );
}

// Multiple Suspense boundaries
function App() {
  return (
    <div>
      <Suspense fallback={<div>Loading header...</div>}>
        <Header />
      </Suspense>
      <Suspense fallback={<div>Loading content...</div>}>
        <MainContent />
      </Suspense>
      <Suspense fallback={<div>Loading sidebar...</div>}>
        <Sidebar />
      </Suspense>
    </div>
  );
}
```

---

## Performance Optimization

### 1. React.memo
- Memoize functional components
- Prevent unnecessary re-renders
- Shallow comparison

**Example:**
```jsx
// Basic memo
const ExpensiveComponent = React.memo(function ExpensiveComponent({ data }) {
  // Expensive rendering logic
  return <div>{/* Complex UI */}</div>;
});

// Custom comparison function
const UserCard = React.memo(
  function UserCard({ user, onUpdate }) {
    return (
      <div>
        <h3>{user.name}</h3>
        <button onClick={() => onUpdate(user.id)}>Update</button>
      </div>
    );
  },
  (prevProps, nextProps) => {
    // Return true if props are equal (skip re-render)
    // Return false if props are different (re-render)
    return prevProps.user.id === nextProps.user.id &&
           prevProps.user.name === nextProps.user.name;
  }
);

// Usage
function App() {
  const [count, setCount] = useState(0);
  const [user, setUser] = useState({ id: 1, name: 'John' });
  
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Count: {count}</button>
      {/* UserCard won't re-render when count changes */}
      <UserCard user={user} onUpdate={setUser} />
    </div>
  );
}
```

### 2. useMemo
- Memoize expensive calculations
- Dependency array

**Example:**
```jsx
function ExpensiveList({ items, filter }) {
  // Expensive filtering - only recomputes when items or filter changes
  const filteredItems = useMemo(() => {
    console.log('Filtering items...');
    return items.filter(item =>
      item.name.toLowerCase().includes(filter.toLowerCase())
    );
  }, [items, filter]);
  
  // Expensive sorting - only recomputes when filteredItems changes
  const sortedItems = useMemo(() => {
    console.log('Sorting items...');
    return [...filteredItems].sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }, [filteredItems]);
  
  // Expensive calculation
  const total = useMemo(() => {
    return sortedItems.reduce((sum, item) => sum + item.price, 0);
  }, [sortedItems]);
  
  return (
    <div>
      <p>Total: ${total}</p>
      <ul>
        {sortedItems.map(item => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

### 3. useCallback
- Memoize callback functions
- Prevent child re-renders

**Example:**
```jsx
// Without useCallback - function recreated on every render
function Parent() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  
  // This function is recreated on every render
  const handleClick = () => {
    console.log('Clicked');
  };
  
  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <ExpensiveChild onClick={handleClick} />
    </div>
  );
}

// With useCallback - function only recreated when dependencies change
function ParentOptimized() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  
  // Memoized callback - only changes when count changes
  const handleClick = useCallback(() => {
    console.log('Count:', count);
  }, [count]);
  
  // Memoized callback with parameters
  const handleItemClick = useCallback((id) => {
    console.log('Item clicked:', id);
  }, []); // No dependencies - function never changes
  
  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <ExpensiveChild onClick={handleClick} />
      <ItemList onItemClick={handleItemClick} />
    </div>
  );
}

const ExpensiveChild = React.memo(({ onClick }) => {
  console.log('ExpensiveChild rendered');
  return <button onClick={onClick}>Click me</button>;
});
```

### 4. Code Splitting
- Lazy loading
- Route-based splitting
- Component-based splitting

**Example:**
```jsx
// Component-based code splitting
const HeavyChart = React.lazy(() => import('./HeavyChart'));
const DataTable = React.lazy(() => import('./DataTable'));

function Dashboard() {
  const [showChart, setShowChart] = useState(false);
  const [showTable, setShowTable] = useState(false);
  
  return (
    <div>
      <button onClick={() => setShowChart(true)}>Show Chart</button>
      <button onClick={() => setShowTable(true)}>Show Table</button>
      
      {showChart && (
        <Suspense fallback={<div>Loading chart...</div>}>
          <HeavyChart />
        </Suspense>
      )}
      
      {showTable && (
        <Suspense fallback={<div>Loading table...</div>}>
          <DataTable />
        </Suspense>
      )}
    </div>
  );
}

// Route-based splitting (React Router)
import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
```

### 5. Virtualization
- React Window
- React Virtualized
- Render only visible items

**Example:**
```jsx
// Using react-window
import { FixedSizeList } from 'react-window';

function VirtualizedList({ items }) {
  const Row = ({ index, style }) => (
    <div style={style}>
      {items[index].name}
    </div>
  );
  
  return (
    <FixedSizeList
      height={600}
      itemCount={items.length}
      itemSize={50}
      width="100%"
    >
      {Row}
    </FixedSizeList>
  );
}

// Using react-virtualized
import { List } from 'react-virtualized';

function VirtualizedList2({ items }) {
  const rowRenderer = ({ key, index, style }) => (
    <div key={key} style={style}>
      {items[index].name}
    </div>
  );
  
  return (
    <List
      width={300}
      height={600}
      rowCount={items.length}
      rowHeight={50}
      rowRenderer={rowRenderer}
    />
  );
}

// Manual virtualization
function ManualVirtualizedList({ items }) {
  const [scrollTop, setScrollTop] = useState(0);
  const containerRef = useRef();
  const itemHeight = 50;
  const visibleCount = 10;
  
  const startIndex = Math.floor(scrollTop / itemHeight);
  const endIndex = Math.min(startIndex + visibleCount, items.length);
  
  const visibleItems = items.slice(startIndex, endIndex);
  
  return (
    <div
      ref={containerRef}
      style={{ height: 500, overflow: 'auto' }}
      onScroll={(e) => setScrollTop(e.target.scrollTop)}
    >
      <div style={{ height: items.length * itemHeight, position: 'relative' }}>
        {visibleItems.map((item, index) => (
          <div
            key={item.id}
            style={{
              position: 'absolute',
              top: (startIndex + index) * itemHeight,
              height: itemHeight
            }}
          >
            {item.name}
          </div>
        ))}
      </div>
    </div>
  );
}
```

### 6. Profiling
- React DevTools Profiler
- Performance monitoring
- Identifying bottlenecks

**Example:**
```jsx
// Using React.Profiler
function onRenderCallback(id, phase, actualDuration) {
  console.log('Component:', id);
  console.log('Phase:', phase); // "mount" or "update"
  console.log('Duration:', actualDuration);
}

function App() {
  return (
    <Profiler id="App" onRender={onRenderCallback}>
      <Header />
      <MainContent />
      <Footer />
    </Profiler>
  );
}

// Performance monitoring hook
function usePerformanceMonitor(componentName) {
  useEffect(() => {
    const startTime = performance.now();
    
    return () => {
      const endTime = performance.now();
      const duration = endTime - startTime;
      console.log(`${componentName} render time: ${duration}ms`);
    };
  });
}

function MyComponent() {
  usePerformanceMonitor('MyComponent');
  return <div>Content</div>;
}

// Identifying re-renders
function useWhyDidYouUpdate(name, props) {
  const previousProps = useRef();
  
  useEffect(() => {
    if (previousProps.current) {
      const allKeys = Object.keys({ ...previousProps.current, ...props });
      const changedProps = {};
      
      allKeys.forEach(key => {
        if (previousProps.current[key] !== props[key]) {
          changedProps[key] = {
            from: previousProps.current[key],
            to: props[key]
          };
        }
      });
      
      if (Object.keys(changedProps).length) {
        console.log('[why-did-you-update]', name, changedProps);
      }
    }
    
    previousProps.current = props;
  });
}
```

---

## Testing

### 1. Testing Libraries
- Jest
- React Testing Library
- Enzyme (legacy)

**Example:**
```jsx
// Setup with React Testing Library
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Button from './Button';

test('renders button with text', () => {
  render(<Button>Click me</Button>);
  const button = screen.getByText('Click me');
  expect(button).toBeInTheDocument();
});

test('calls onClick when clicked', () => {
  const handleClick = jest.fn();
  render(<Button onClick={handleClick}>Click me</Button>);
  
  fireEvent.click(screen.getByText('Click me'));
  expect(handleClick).toHaveBeenCalledTimes(1);
});
```

### 2. Testing Concepts
- Unit testing
- Integration testing
- Snapshot testing

**Example:**
```jsx
// Unit test
import { render, screen } from '@testing-library/react';
import UserCard from './UserCard';

test('displays user name', () => {
  const user = { id: 1, name: 'John Doe', email: 'john@example.com' };
  render(<UserCard user={user} />);
  
  expect(screen.getByText('John Doe')).toBeInTheDocument();
  expect(screen.getByText('john@example.com')).toBeInTheDocument();
});

// Integration test
import { render, screen, waitFor } from '@testing-library/react';
import UserProfile from './UserProfile';

test('loads and displays user profile', async () => {
  render(<UserProfile userId={1} />);
  
  expect(screen.getByText('Loading...')).toBeInTheDocument();
  
  await waitFor(() => {
    expect(screen.getByText('John Doe')).toBeInTheDocument();
  });
});

// Snapshot test
import { render } from '@testing-library/react';
import Button from './Button';

test('matches snapshot', () => {
  const { container } = render(<Button>Click me</Button>);
  expect(container.firstChild).toMatchSnapshot();
});
```

### 3. Testing Hooks
- `@testing-library/react-hooks`
- Custom hook testing

**Example:**
```jsx
import { renderHook, act } from '@testing-library/react-hooks';
import { useCounter } from './useCounter';

test('increments counter', () => {
  const { result } = renderHook(() => useCounter());
  
  expect(result.current.count).toBe(0);
  
  act(() => {
    result.current.increment();
  });
  
  expect(result.current.count).toBe(1);
});

// Testing custom hook with dependencies
import { renderHook } from '@testing-library/react-hooks';
import { useFetch } from './useFetch';

test('fetches data', async () => {
  const { result, waitForNextUpdate } = renderHook(() =>
    useFetch('/api/data')
  );
  
  expect(result.current.loading).toBe(true);
  
  await waitForNextUpdate();
  
  expect(result.current.loading).toBe(false);
  expect(result.current.data).toBeDefined();
});
```

### 4. Mocking
- Mock functions
- Mock modules
- Mock API calls

**Example:**
```jsx
// Mocking functions
import { render, screen, fireEvent } from '@testing-library/react';
import Form from './Form';

test('submits form with data', () => {
  const handleSubmit = jest.fn();
  render(<Form onSubmit={handleSubmit} />);
  
  fireEvent.change(screen.getByLabelText('Name'), {
    target: { value: 'John' }
  });
  fireEvent.click(screen.getByText('Submit'));
  
  expect(handleSubmit).toHaveBeenCalledWith({ name: 'John' });
});

// Mocking modules
jest.mock('./api', () => ({
  fetchUser: jest.fn(() => Promise.resolve({ id: 1, name: 'John' }))
}));

import { fetchUser } from './api';
import UserProfile from './UserProfile';

test('displays user from API', async () => {
  render(<UserProfile userId={1} />);
  
  await waitFor(() => {
    expect(screen.getByText('John')).toBeInTheDocument();
  });
  
  expect(fetchUser).toHaveBeenCalledWith(1);
});

// Mocking API calls with MSW (Mock Service Worker)
import { rest } from 'msw';
import { setupServer } from 'msw/node';

const server = setupServer(
  rest.get('/api/users/:id', (req, res, ctx) => {
    return res(ctx.json({ id: 1, name: 'John Doe' }));
  })
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

test('fetches user data', async () => {
  render(<UserProfile userId={1} />);
  
  await waitFor(() => {
    expect(screen.getByText('John Doe')).toBeInTheDocument();
  });
});
```

---

## Best Practices

### 1. Component Design
- Single Responsibility Principle
- Composition over inheritance
- Small, focused components

**Example:**
```jsx
// ❌ Bad: Large component doing too much
function UserDashboard() {
  // 200+ lines of code
  // Handles user data, posts, comments, settings, etc.
}

// ✅ Good: Small, focused components
function UserProfile({ user }) {
  return (
    <div>
      <Avatar src={user.avatar} />
      <UserName name={user.name} />
      <UserBio bio={user.bio} />
    </div>
  );
}

function UserPosts({ posts }) {
  return (
    <div>
      {posts.map(post => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}

function UserDashboard({ user, posts }) {
  return (
    <div>
      <UserProfile user={user} />
      <UserPosts posts={posts} />
    </div>
  );
}
```

### 2. State Management
- Lift state up when needed
- Avoid unnecessary state
- Use Context for global state

**Example:**
```jsx
// ❌ Bad: Unnecessary state
function Component() {
  const [fullName, setFullName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  
  // fullName can be derived from firstName + lastName
}

// ✅ Good: Derived state
function Component() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const fullName = `${firstName} ${lastName}`;
}

// ✅ Good: Lifting state up
function TemperatureConverter() {
  const [celsius, setCelsius] = useState('');
  const [fahrenheit, setFahrenheit] = useState('');
  
  // State is in common ancestor
  return (
    <div>
      <CelsiusInput value={celsius} onChange={setCelsius} />
      <FahrenheitInput value={fahrenheit} onChange={setFahrenheit} />
    </div>
  );
}
```

### 3. Performance
- Use React.memo appropriately
- Optimize re-renders
- Code splitting

**Example:**
```jsx
// ✅ Good: Memoize expensive components
const ExpensiveList = React.memo(function ExpensiveList({ items }) {
  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
});

// ✅ Good: Memoize callbacks
function Parent() {
  const [count, setCount] = useState(0);
  const handleClick = useCallback(() => {
    console.log('Clicked');
  }, []);
  
  return <Child onClick={handleClick} />;
}

// ✅ Good: Code splitting
const HeavyComponent = React.lazy(() => import('./HeavyComponent'));
```

### 4. Code Organization
- Folder structure
- Component organization
- Separation of concerns

**Example:**
```
src/
  components/
    Button/
      Button.jsx
      Button.test.js
      Button.css
    Modal/
      Modal.jsx
      Modal.test.js
      Modal.css
  hooks/
    useFetch.js
    useLocalStorage.js
  utils/
    helpers.js
    constants.js
  services/
    api.js
    auth.js
  contexts/
    ThemeContext.js
    UserContext.js
  pages/
    Home/
      Home.jsx
    About/
      About.jsx
```

### 5. Accessibility
- Semantic HTML
- ARIA attributes
- Keyboard navigation

**Example:**
```jsx
// ❌ Bad: Not accessible
function Button() {
  return <div onClick={handleClick}>Click me</div>;
}

// ✅ Good: Accessible
function Button({ children, onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={children}
      aria-disabled={disabled}
    >
      {children}
    </button>
  );
}

// ✅ Good: Keyboard navigation
function Modal({ isOpen, onClose, children }) {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [isOpen, onClose]);
  
  if (!isOpen) return null;
  
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <h2 id="modal-title">Modal Title</h2>
      {children}
      <button onClick={onClose}>Close</button>
    </div>
  );
}
```

### 6. Security
- XSS prevention
- Sanitize user input
- Secure API calls

**Example:**
```jsx
// ❌ Bad: XSS vulnerability
function UserComment({ comment }) {
  return <div dangerouslySetInnerHTML={{ __html: comment }} />;
}

// ✅ Good: Sanitize input
import DOMPurify from 'dompurify';

function UserComment({ comment }) {
  const sanitized = DOMPurify.sanitize(comment);
  return <div dangerouslySetInnerHTML={{ __html: sanitized }} />;
}

// ✅ Good: Escape by default (React does this)
function UserComment({ comment }) {
  return <div>{comment}</div>; // Automatically escaped
}

// ✅ Good: Secure API calls
async function fetchUserData(userId) {
  const response = await fetch(`/api/users/${userId}`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${getToken()}`,
      'Content-Type': 'application/json'
    },
    credentials: 'same-origin'
  });
  
  if (!response.ok) {
    throw new Error('Failed to fetch user data');
  }
  
  return response.json();
}
```

### 7. Naming Conventions
- PascalCase for components
- camelCase for functions/variables
- Descriptive names

**Example:**
```jsx
// ✅ Good: Component naming
function UserProfile() {}
function NavigationBar() {}
function ProductCard() {}

// ✅ Good: Function naming
function handleClick() {}
function fetchUserData() {}
function calculateTotal() {}

// ✅ Good: Variable naming
const userName = 'John';
const isLoggedIn = true;
const userList = [];

// ✅ Good: Hook naming
function useCounter() {}
function useFetch() {}
function useLocalStorage() {}

// ❌ Bad: Unclear names
function Component() {}
function func() {}
const x = 5;
```

### 8. TypeScript
- Type safety
- Interface definitions
- Type inference

**Example:**
```tsx
// Component with TypeScript
interface UserCardProps {
  user: {
    id: number;
    name: string;
    email: string;
  };
  onEdit?: (id: number) => void;
}

function UserCard({ user, onEdit }: UserCardProps) {
  return (
    <div>
      <h3>{user.name}</h3>
      <p>{user.email}</p>
      {onEdit && <button onClick={() => onEdit(user.id)}>Edit</button>}
    </div>
  );
}

// Custom hook with TypeScript
interface UseCounterReturn {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
}

function useCounter(initialValue: number = 0): UseCounterReturn {
  const [count, setCount] = useState<number>(initialValue);
  
  const increment = useCallback(() => {
    setCount(c => c + 1);
  }, []);
  
  const decrement = useCallback(() => {
    setCount(c => c - 1);
  }, []);
  
  const reset = useCallback(() => {
    setCount(initialValue);
  }, [initialValue]);
  
  return { count, increment, decrement, reset };
}

// Context with TypeScript
interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  
  const toggleTheme = useCallback(() => {
    setTheme(t => t === 'light' ? 'dark' : 'light');
  }, []);
  
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
```

---

## Additional Resources

### Official Documentation
- [React Official Docs](https://react.dev/)
- [React API Reference](https://react.dev/reference/react)

### Learning Resources
- React Tutorial
- React Patterns
- React Best Practices

### Tools
- Create React App
- Vite
- Next.js
- React DevTools

---

## Version History

- **React 18**: Concurrent features, automatic batching, Suspense improvements
- **React 17**: No new features, focused on upgrade path
- **React 16**: Hooks, Context API, Fragments, Error Boundaries
- **React 15**: Improved error handling, better performance

---

*Last updated: 2025*

