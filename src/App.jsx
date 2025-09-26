import React, { useState } from 'react';
import CounterDisplay from './CounterDisplay';
import CounterButtons from './CounterButtons';

const App = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <CounterDisplay count={count} />
      <CounterButtons
        increment={() => setCount(count + 1)}
        decrement={() => setCount(count - 1)}
        reset={() => setCount(0)}
      />
    </div>
  );
};

export default App;
