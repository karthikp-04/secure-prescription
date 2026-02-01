import { useState } from "react";
import { post } from "./api";

export default function Login({ setStep, setUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  async function login() {
    await post("/auth/login", { username, password });
    setUser({ username, role: null }); // role will be set after OTP
    setStep("otp");
  }


  return (
    <>
      <h2>Login</h2>
      <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
      <button onClick={login}>Login</button>
      <br /><br />
      <button onClick={() => setStep("register")}>Register</button>
    </>
  );
}
