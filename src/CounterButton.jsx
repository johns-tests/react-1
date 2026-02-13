import { useState } from 'react'

function CounterButton() {
  const [count, setCount] = useState(0);

  function updateCount() {
    setCount(prevCount => prevCount + 1);
  }

  return (
    <button onClick={updateCount}>
      Clicked {count} times
    </button>
  );
}

export default CounterButton
