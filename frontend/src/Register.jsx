import { useState } from "react";
import { post } from "./api";

export default function Register({ setStep }) {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "DOCTOR"
  });

  async function register() {
    await post("/auth/register", form);
    alert("Registered successfully");
    setStep("login");
  }

  return (
    <>
      <h2>Register</h2>

      <input placeholder="Username"
        onChange={e => setForm({ ...form, username: e.target.value })} />

      <input placeholder="Email"
        onChange={e => setForm({ ...form, email: e.target.value })} />

      <input type="password" placeholder="Password"
        onChange={e => setForm({ ...form, password: e.target.value })} />

      <select onChange={e => setForm({ ...form, role: e.target.value })}>
        <option>DOCTOR</option>
        <option>PHARMACIST</option>
        <option>ADMIN</option>
      </select>

      <br /><br />
      <button onClick={register}>Register</button>
    </>
  );
}
