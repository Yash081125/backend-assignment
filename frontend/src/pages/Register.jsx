import { useState } from "react";
import API from "../services/api";

export default function Register() {
  const [data, setData] = useState({
    name: "", email: "", password: ""
  });

  const handleRegister = async () => {
    try {
      await API.post("/auth/register", data);
      alert("Registered successfully");
      window.location.href = "/";
    } catch {
      alert("Error registering");
    }
  };

  return (
    <div>
      <h2>Register</h2>

      <input placeholder="Name"
        onChange={e => setData({ ...data, name: e.target.value })} />

      <br /><br />

      <input placeholder="Email"
        onChange={e => setData({ ...data, email: e.target.value })} />

      <br /><br />

      <input type="password" placeholder="Password"
        onChange={e => setData({ ...data, password: e.target.value })} />

      <br /><br />

      <button onClick={handleRegister}>Register</button>
    </div>
  );
}