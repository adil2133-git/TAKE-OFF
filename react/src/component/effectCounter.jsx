import { useState, useEffect } from "react";

export default function AutoCounter() {
  const [count, setCount] = useState(1);

  useEffect(() => {
    if (count >= 3) return; // Stop condition so it doesn't run infinitely

    const timer = setTimeout(() => {
      setCount((prev) => prev + 1); // Functional update avoids stale closures
    }, 1000);

    return () => clearTimeout(timer); // Cleanup prevents memory leaks / double-ticks in StrictMode
  }, [count]); // Re-runs whenever `count` changes until `count === 3`

  return <h1>Count: {count}</h1>;
}