import { useEffect, useState } from "react";

function Component() {
  const [count, setCount] = useState(0);
  const [color, setcolor] = useState("green");
  useEffect(() => {
    document.title = `count:${count} ${color}`;
  }, [count, color]);
  function addCount() {
    setCount((c) => c + 1);
  }
  function subtractCount() {
    setCount((c) => c - 1);
  }
  function changeColor() {
    setcolor((c) => (c === "green" ? "red" : "green"));
  }
  return (
    <>
      <p style={{ color: color }}>Count:{count}</p>
      <button onClick={addCount}>add </button>
      <button onClick={subtractCount}>subtract </button>
      <br />
      <button onClick={changeColor}>Change Color</button>
    </>
  );
}

export default Component;
