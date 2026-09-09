import { useEffect, useRef, useState } from "react";
import useCounter from "../hooks/useCounter";

export default function HomePage() {
  const { count, increment, decrement, reset } = useCounter();

  const [name, setName] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    document.title = `Counter: ${count}`;
  }, [count]);

  const focusInput = () => {
    inputRef.current?.focus();
  };

  return (
    <div>
      <h1>Home Page</h1>

      <h2>Counter: {count}</h2>

      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>

      <br />
      <br />

      <input
        ref={inputRef}
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={focusInput}>Focus Input</button>

      <p>Hello, {name}</p>
    </div>
  );
}