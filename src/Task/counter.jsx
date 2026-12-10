import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <>
      <h1>Counter</h1>

      <p>Count : {count}</p>

      <button onClick={() => setCount(count + 1)}>+</button>

      <button
        disabled={count === 0}
        onClick={() => {
          if (count > 0) {
            setCount(count - 1);
          }
        }}
      >
        -
      </button>
      <button onClick={() => setCount(0)}>Reset</button>
    </>
  );
}

export default Counter;
