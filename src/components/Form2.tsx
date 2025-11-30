
import { useState } from "react";

const Form2 = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });
  
  return (
    <>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          width: "200px",
        }}
      >
        <label>
          First Name:
          <input value={form.firstName} onChange={(e) =>setForm({
            ...form,
            firstName: e.target.value
          })} />
        </label>
        <label>
          Last Name:
          <input value={form.lastName} onChange={(e)=>setForm({
            ...form,
            lastName: e.target.value
          })} />
        </label>
        <label>
          Email:
          <input value={form.email} onChange={(e)=>setForm({
            ...form,
            email:e.target.value
          })} />
        </label>
        <p>{form.firstName}</p>
        <p>{form.lastName}</p>
        <p>{form.email}</p>
      </div>
    </>
  );
};

export default Form2;
