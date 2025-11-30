import React from "react";
import { useState } from "react";

const Form3 = () => {
  const [person, setPerson] = useState({
    name: "Niki de Saint Phalle",
    artwork: {
      title: "Blue Nana",
      city: "Hamburg",
      image: "https://i.imgur.com/Sd1AgUOm.jpg",
    },
  });
  const handleName = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPerson({
      ...person,
      name: e.target.value,
    });
  };
  const handleTitle = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPerson({
      ...person,
      artwork: {
        ...person.artwork,
        title: e.target.value,
      },
    });
  };

  const handleCity = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPerson({
      ...person,
      artwork: {
        ...person.artwork,
        city: e.target.value,
      },
    });
  };

  const handleImage = () =>{
    setPerson({
        ...person,
        artwork:{
            ...person.artwork,
            image: "https://i.imgur.com/Sd1AgUOm.jpg",
        }
    })
  }
  return (
    <div style={{ display:"flex",flexDirection:"column", gap:"10px", width:"200px" }}>
      <label>
        Name:
        <input value={person.name} onChange={handleName} />
      </label>
      <label>
        Title:
        <input value={person.artwork.title} onChange={handleTitle} />
      </label>
      <label>
        City:
        <input value={person.artwork.city} onChange={handleCity} />
      </label>
      <label>
        Image:
        <input value={person.artwork.image} onChange={handleImage}/>
      </label>
      <p>artwork Title
        {person.artwork.title}
         Name City
         {person.artwork.city}
         </p>
      
    </div>
  );
};

export default Form3;
