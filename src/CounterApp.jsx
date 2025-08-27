import React, { useState } from "react";
import "./App.css"; 

function CounterApp() {
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <h1>Counter: {count}</h1>
      <div className="btnsContainer">
        <button id="decrease" onClick={() => setCount(count - 1)}>
          decrease
        </button>
        <button id="increase" onClick={() => setCount(count + 1)}>
          increment
        </button>
      </div>
    </div>
  );
}

export default CounterApp;
