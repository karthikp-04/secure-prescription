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
    <div className="auth-container">
      <div className="card">
        <h2>Login</h2>
        <input
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="primary" onClick={login}>
          Login
        </button>
        <div className="text-center mt-4">
          <span className="text-muted">Don't have an account? </span>
          <button
            className="secondary"
            style={{ width: "auto", padding: "0.25rem 0.5rem", fontSize: "0.875rem" }}
            onClick={() => setStep("register")}
          >
            Register
          </button>
        </div>
      </div>
    </div>
  );
}
