import React, { useState } from "react";

const UseState2 = () => {
  const [formData, setFormData] = useState({
    username: "",
  });

  const handleInput = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  return (
    <div>
      <form action="">
        <input
          type="text"
          name="username"
          placeholder="name"
          value={formData.username}
          onChange={handleInput}
        />
        <button>Submit</button>
      </form>
      <div>
        <p>{`My name is ${formData.username}`}</p>
      </div>
    </div>
  );
};

export default UseState2;
