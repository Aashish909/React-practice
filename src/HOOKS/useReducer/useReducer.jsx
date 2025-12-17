//useReducer is like useState but you can have multiple state
//useReducer is a function that runs after every render, its a site useEffect
// const [state, dispatch] = useReducer(reducer, initialState)
//that reducer fn has two argument (state , action)

import React, { useState, useReducer } from "react";
import reducer from "./reducer";

const UseReducer = () => {
  let initialState = 0;
  // const [count, setCount] =useState(0)
  const [count, dispatch] = useReducer(reducer, initialState);
  return (
    <div>
      <button onClick={() => dispatch({ type: "DEC" })}>-</button>
      {count}
      <button onClick={() => dispatch({ type: "INC" })}>+</button>
    </div>
  );
};

export default UseReducer;
