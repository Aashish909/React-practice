import React, { useRef } from "react";

const UseRef2 = () => {
  const inputRef = useRef();

  const changeBorder = () => {
    inputRef.current.focus();
    inputRef.current.style.backgroundColor = "red";
  };
  return (
    <div>
      <input type="text" ref={inputRef} />
      <br />
      <button onClick={changeBorder}>change input color</button>
    </div>
  );
};

export default UseRef2;
