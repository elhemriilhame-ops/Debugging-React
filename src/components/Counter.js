import { useState } from "react";

function Counter({ start }) {
  const [count, setCount] = useState(start);

  const increment = () => {
    setCount(count + 2); // unexpected behavior
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>+</button>
    </div>
  );
}

export default Counter;
