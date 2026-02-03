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
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h2>Pharmacist Dashboard</h2>
          <p className="text-muted">Logged in as {user.username}</p>
        </div>
        <button
          className="secondary"
          style={{ width: "auto" }}
          onClick={logout}
        >
          Logout
        </button>
      </header>

      <section style={{ marginBottom: "2rem" }}>
        <h3>Pending Prescriptions</h3>
        <div className="dashboard-grid">
          {list.length > 0 ? (
            list.map((p) => (
              <div key={p.id} className="card">
                <div className="flex-row">
                  <span className="text-muted">ID: {p.id}</span>
                </div>
                <h3 style={{ margin: 0 }}>{p.patientName}</h3>
                <button
                  className="primary mt-4"
                  onClick={() => verifyPrescription(p.id)}
                >
                  Verify Now
                </button>
              </div>
            ))
          ) : (
            <p className="text-muted">No pending prescriptions at this time.</p>
          )}
        </div>
      </section>

      {verifiedData && (
        <section className="card" style={{ border: "2px solid var(--primary)" }}>
          <h3 style={{ color: "var(--primary)" }}>Dispense Medicine</h3>
          <div className="dashboard-grid">
            <div>
              <p className="text-muted">Patient</p>
              <p style={{ fontWeight: 600 }}>{verifiedData.patientName}</p>
            </div>
            <div>
              <p className="text-muted">Medicine</p>
              <p style={{ fontWeight: 600, color: "var(--primary)" }}>
                {verifiedData.medicine}
              </p>
            </div>
            <div>
              <p className="text-muted">Dosage</p>
              <p style={{ fontWeight: 600 }}>{verifiedData.dosage}</p>
            </div>
            <div>
              <p className="text-muted">Prescription ID</p>
              <p style={{ fontWeight: 600 }}>{verifiedData.id}</p>
            </div>
          </div>
          <button
            className="primary mt-4"
            onClick={() => setVerifiedData(null)}
          >
            Done Dispensing
          </button>
        </section>
      )}
    </div>
  );
}
