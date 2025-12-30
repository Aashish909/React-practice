import React, { useState, useMemo, useCallback } from "react";

// useMemo -> memoize value
// useCallback -> memoize function

const UseCallback = () => {
  const [myNum, setMyNum] = useState(0);
  const [show, setShow] = useState(false);

  // ✅ memoized function
  const getValue = useCallback(() => {
    setMyNum((prev) => prev + 1);
  }, []);

  const countNumber = (num) => {
    console.log("🚀 Counting number:", num);
    for (let i = 0; i <= 1000000000; i++) {}
    return num;
  };

  // ✅ memoized value
  const CheckData = useMemo(() => {
    return countNumber(myNum);
  }, [myNum]);

  return (
    <div>
      <button onClick={getValue} style={{ backgroundColor: "red" }}>
        Counter
      </button>

      <p> My new number : {CheckData} </p>

      <button onClick={() => setShow(!show)}>
        {show ? "You clicked me" : "Click me plz"}
      </button>
    </div>
  );
};

export default UseCallback;
