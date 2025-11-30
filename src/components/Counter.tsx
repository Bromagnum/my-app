import { useState } from "react";

const Counter = () => {

    const [age,setAge]= useState(0);
    const increment = () => {
        setAge(a => a + 1);
    }

    const reset = () =>{
        setAge(0);
    }
  return (
    <>
    <h1>Your age: {age}</h1>
    <button onClick={()=>{
        increment();
        increment();
        increment();    
    }}>+3</button>
    <button onClick={increment}>+1</button>
    <button onClick = {reset}>Reset</button>
    </>
  )
}

export default Counter