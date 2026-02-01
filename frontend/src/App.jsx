import { useState } from "react";
import Login from "./Login";
import Otp from "./Otp";
import Register from "./Register";
import Doctor from "./Doctor";
import Pharmacist from "./Pharmacist";
import Admin from "./Admin";

export default function App() {
  const [step, setStep] = useState("login");
  const [user, setUser] = useState(null);
  console.log("STEP:", step, "USER:", user);


  // REGISTER
  if (step === "register") {
    return <Register setStep={setStep} />;
  }

  // LOGIN
  if (step === "login") {
    return <Login setStep={setStep} setUser={setUser} />;
  }

  // OTP
  if (step === "otp") {
    return <Otp setStep={setStep} user={user} setUser={setUser} />;
  }

  // DASHBOARD (THIS WAS MISSING / BROKEN)
  if (step === "loggedin" && user) {
    if (user.role === "DOCTOR") {
      return <Doctor user={user} setStep={setStep} />;
    }
    if (user.role === "PHARMACIST") {
      return <Pharmacist user={user} setStep={setStep} />;
    }
    if (user.role === "ADMIN") {
      return <Admin user={user} setStep={setStep} />;
    }
  }

  // FALLBACK (PREVENT WHITE SCREEN)
  return <h3>Loading...</h3>;
}
