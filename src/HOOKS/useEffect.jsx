//useEffect is a function that runs after every render, its a site useEffect

import React, { useEffect, useState } from "react";

const UseEffect = () => {
  const [count, setCount] = useState(0);

  const updateCount = (val) => {
    if (val === "inc") return setCount((prev) => prev + 1);
    if (val === "dec") return setCount((prev) => prev - 1);
  };

  //Ne dependecy
  // useEffect(() => {
  //   document.title = count;
  // });

  //empty dependecy array
  // useEffect(() => {
  //   document.title = count;
  // }, []);
  //perfect for api call

  //Dependecy array
  useEffect(() => {
    document.title = count;
  }, [count]);

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => updateCount("inc")}>+</button>
      <button onClick={() => updateCount("dec")}>-</button>
    </div>
  );
};

export default UseEffect;
