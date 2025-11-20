// 03. Lifting State Up
// Moving state to common ancestor
// Sharing state between components
// Single source of truth

import React, { useState } from 'react';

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

export { TemperatureInput, App };

