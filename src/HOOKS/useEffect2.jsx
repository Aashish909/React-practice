import React, { useEffect, useState } from "react";

const UseEffect2 = () => {
  const [size, setSize] = useState(window.screen.width);

  const currentScreenSize = () => {
    setSize(() => window.innerWidth);
  };

  useEffect(() => {
    window.addEventListener("resize", currentScreenSize);
    return () => window.removeEventListener("resize", currentScreenSize);
  });
  return (
    <div>
      <h1>
        Your screen size is <span>{size}</span>
      </h1>
    </div>
  );
};

export default UseEffect2;
