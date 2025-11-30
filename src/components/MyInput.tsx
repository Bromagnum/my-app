import React, { useState } from "react";

const MyInput = () => {
  const [text, setText] = useState("");
  
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };
  return (
    <>
      <input value={text} onChange={handleChange} />
      <p>You typed: {text}</p>
      <button onClick={() => setText("")}>
        Reset
      </button>
    </>
  );
};

export default MyInput;
