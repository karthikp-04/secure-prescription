import { useEffect, useState } from "react";
import { get, post } from "./api";

export default function Pharmacist({ user, setStep }) {
  const [list, setList] = useState([]);
  const [verifiedData, setVerifiedData] = useState(null);

  async function loadPending() {
    const res = await get(
      "/prescription/pending?username=" + encodeURIComponent(user.username)
    );
    setList(Array.isArray(res) ? res : []);
  }

  async function verifyPrescription(id) {
        try {
            const res = await post(
            "/prescription/verify/" + id +
            "?username=" + encodeURIComponent(user.username)
            );

            if (typeof res === "string") {
            alert(res);
            return;
            }

            // ✅ Show decrypted details
            setVerifiedData(res);

            // ✅ Remove verified item from pending list instantly
            setList(prev => prev.filter(p => p.id !== id));

        } catch (e) {
            alert("Verification failed");
        }
    }


  async function logout() {
    await post("/auth/logout?username=" + user.username);
    setStep("login");
  }

  useEffect(() => {
    loadPending();
  }, [user.username]);

  return (
    <>
      <h3>Pharmacist Dashboard</h3>

      {list.map(p => (
        <div key={p.id} style={{ border: "1px solid black", padding: 10, margin: 10 }}>
          <p><b>ID:</b> {p.id}</p>
          <p><b>Patient:</b> {p.patientName}</p>
          <button onClick={() => verifyPrescription(p.id)}>Verify</button>
        </div>
      ))}

      {verifiedData && (
        <>
          <hr />
          <h3>Dispense Medicine</h3>
          <p><b>ID:</b> {verifiedData.id}</p>
          <p><b>Patient:</b> {verifiedData.patientName}</p>
          <p><b>Medicine:</b> {verifiedData.medicine}</p>
          <p><b>Dosage:</b> {verifiedData.dosage}</p>
        </>
      )}

      <br />
      <button onClick={logout}>Logout</button>
    </>
  );
}
