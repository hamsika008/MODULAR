import React, { useState } from "react";
import Card from "../components/Card";

function StateDemo({ goHome }) {
  const [count, setCount] = useState(0);

  return (
    <Card>
      <button onClick={goHome}>⬅ Back</button>
      <h2>State Demo</h2>

      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>

      <p>Count: {count}</p>
    </Card>
  );
}

export default StateDemo;