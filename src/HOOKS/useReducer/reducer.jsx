import React from "react";

const reducer = (count, action) => {
  if (action.type === "INC") return count + 1;
  if (action.type === "DEC") {
    let newCount = 0;
    count >= 1 ? (newCount = count - 1) : (newCount = 0);
    return newCount;
  }
  return count;
};

export default reducer;
