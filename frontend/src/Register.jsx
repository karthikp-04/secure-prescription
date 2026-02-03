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
    <div className="auth-container">
      <div className="card">
        <h2>Register</h2>

        <input
          placeholder="Username"
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />

        <input
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <div className="flex-row">
          <span className="text-muted">Role:</span>
          <select
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            style={{
              flex: 1,
              padding: "0.75rem",
              borderRadius: "calc(var(--radius) / 2)",
              border: "1px solid var(--border)",
              fontSize: "1rem",
            }}
          >
            <option>DOCTOR</option>
            <option>PHARMACIST</option>
            <option>ADMIN</option>
          </select>
        </div>

        <button className="primary mt-4" onClick={register}>
          Register
        </button>
        <div className="text-center mt-4">
          <span className="text-muted">Already have an account? </span>
          <button
            className="secondary"
            style={{ width: "auto", padding: "0.25rem 0.5rem", fontSize: "0.875rem" }}
            onClick={() => setStep("login")}
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}
