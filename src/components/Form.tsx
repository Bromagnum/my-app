import React from 'react'
import  { useState } from 'react';

const Form = () => {
    const [name,setName] = useState("");
    const [age,setAge] = useState(0);

    const handleName = (e: React.ChangeEvent<HTMLInputElement>) =>{
        setName(e.target.value);
    }

    const handleAge = () => {
        setAge(age + 1);
    }

  return (
    <>
    <input value={name} onChange={handleName} />
    <button onClick={handleAge}>
        Increment age
    </button>
    <p>Hello,  {name}. You are {age}</p>
    </>
  )
}

export default Form