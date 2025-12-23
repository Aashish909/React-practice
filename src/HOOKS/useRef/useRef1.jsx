//it create mutable variable which will not re-render the components
//Use to access the DOM element directly

import { useEffect, useRef, useState } from "react";

const UseRef1 = () => {
  const [userInput, setUserInput] = useState("");
  // const [count, setCount] = useState();
  const count = useRef(0);

  useEffect(() => {
    // setCount(count + 1);
    count.current = count.current + 1;
  });
  return (
    <div>
      <input
        type="text"
        value={userInput}
        onChange={(e) => setUserInput(e.target.value)}
      />

      <p>
        The number of times the component has been rendered is {count.current}
      </p>
    </div>
  );
};

export default UseRef1;
