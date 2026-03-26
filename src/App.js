import { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset     = () => setCount(0);

  return (
    <div className="app">
      <h1 className="title">Counter</h1>

      <div className="card">
        <p className={`count ${count > 0 ? 'positive' : count < 0 ? 'negative' : ''}`}>
          {count}
        </p>

        <div className="buttons">
          <button className="btn decrement" onClick={decrement}>−</button>
          <button className="btn reset"     onClick={reset}>Reset</button>
          <button className="btn increment" onClick={increment}>+</button>
        </div>
      </div>

      <p className="hint">
        {count === 0 && 'Start counting!'}
        {count > 0  && `${count} above zero`}
        {count < 0  && `${Math.abs(count)} below zero`}
      </p>
    </div>
  );
}

export default App;