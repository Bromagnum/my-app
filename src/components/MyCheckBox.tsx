import React, { useState } from "react";

const MyCheckBox = () => {
  const [liked, setLiked] = useState(false);
  const handleChange = (e:React.ChangeEvent<HTMLInputElement>) =>{
    setLiked(e.target.checked);

  }
  return (
    <>
      <label >
        <input type="checkbox" checked={liked} onChange={handleChange} />I liked
        this
      </label>
      <p>you {liked ? "liked" : "did not like"} this.</p>
    </>
  );
};

export default MyCheckBox;
