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
    <>
      <h2>Enter OTP</h2>
      <input
        placeholder="OTP"
        value={otp}
        onChange={e => setOtp(e.target.value)}
      />
      <button onClick={verify}>Verify OTP</button>
    </>
  );
}
