import React from 'react';
const CounterButtons = ({ increment, decrement, reset }) => {
  return (
    <div className="btn-container">
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
};

export default CounterButtons;
