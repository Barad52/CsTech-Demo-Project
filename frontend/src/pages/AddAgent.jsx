import React from "react";
import axios from "axios";
import { useState } from "react";

function AddAgent() {
  const [form, setForm] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:9587/api/agents", form, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    });
    alert("Agent added");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Name" onChange={e => setForm({...form, name: e.target.value})} />
      <input placeholder="Email" onChange={e => setForm({...form, email: e.target.value})} />
      <input placeholder="Mobile" onChange={e => setForm({...form, mobile: e.target.value})} />
      <input placeholder="Password" type="password"
        onChange={e => setForm({...form, password: e.target.value})} />
      <button>Add Agent</button>
    </form>
  );
}

export default AddAgent;
