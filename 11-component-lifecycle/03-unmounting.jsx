// 03. Unmounting
// componentWillUnmount()
// Cleanup operations

import React, { useState, useEffect } from 'react';

// Class component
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
function TimerHooks() {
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

export { Timer, TimerHooks };

