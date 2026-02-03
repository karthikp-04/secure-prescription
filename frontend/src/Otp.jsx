import { useState } from "react";
import { post } from "./api";

export default function Otp({ setStep, user, setUser }) {
  const [otp, setOtp] = useState("");

  async function verify() {
    if (!otp) {
      alert("Please enter OTP");
      return;
    }

    const res = await post("/auth/verify-otp", {
      username: user.username,
      otp
    });

    console.log("OTP verify response:", res);

    if (res && res.includes("Login successful")) {
      const role = res.split(":")[1]; // ✅ extract role

      alert("Login successful");

      setUser({
        username: user.username,
        role: role
      });

      setStep("loggedin");
    } else {
      alert(res || "OTP verification failed");
    }
  }

  return (
    <div className="auth-container">
      <div className="card">
        <h2>Enter OTP</h2>
        <p className="text-center text-muted" style={{ marginBottom: "1rem" }}>
          Please enter the code sent to your device
        </p>
        <input
          placeholder="OTP Code"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          style={{ textAlign: "center", letterSpacing: "0.5rem", fontSize: "1.25rem" }}
        />
        <button className="primary mt-4" onClick={verify}>
          Verify OTP
        </button>
        <button
          className="secondary mt-4"
          onClick={() => setStep("login")}
        >
          Back to Login
        </button>
      </div>
    </div>
  );
}
