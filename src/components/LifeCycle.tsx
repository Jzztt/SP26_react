import React, { use, useEffect, useState } from "react";

const LifeCycle = () => {
  const [count, setCount] = useState<number>(0);
  useEffect(() => {
    console.log("mounted");
    return () => {
      console.log("unmounted");
    };
  }, []);
  useEffect(() => {
    console.log("updated");
  }, [count]);

  return (
    <>
      <div>LifeCycle</div>
      <p>Count: {count}</p>
      <button onClick={() => setCount((prev) => prev + 1)}>Increment</button>
    </>
  );
};

export default LifeCycle;
