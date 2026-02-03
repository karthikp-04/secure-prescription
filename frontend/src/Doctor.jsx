import { useEffect, useState } from "react";
import { post, get } from "./api";

export default function Doctor({ user, setStep }) {
  const [p, setP] = useState({
    patientName: "",
    medicine: "",
    dosage: ""
  });
  const [list, setList] = useState([]);

  async function logout() {
    await post("/auth/logout?username=" + user.username);
    setStep("login");
  }

  async function create() {
    await post(
      "/prescription/create" +
      "?username=" + encodeURIComponent(user.username) +
      "&patientName=" + encodeURIComponent(p.patientName) +
      "&medicine=" + encodeURIComponent(p.medicine) +
      "&dosage=" + encodeURIComponent(p.dosage)
    );

    alert("Prescription created");
    loadMyPrescriptions();
  }

  async function loadMyPrescriptions() {
    const res = await get(
      "/prescription/doctor/view?username=" + encodeURIComponent(user.username)
    );
    setList(Array.isArray(res) ? res : []);
  }

  useEffect(() => {
    loadMyPrescriptions();
  }, [user.username]);

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h2>Doctor Dashboard</h2>
          <p className="text-muted">Welcome, {user.username}</p>
        </div>
        <button
          className="secondary"
          style={{ width: "auto" }}
          onClick={logout}
        >
          Logout
        </button>
      </header>

      <section className="card" style={{ marginBottom: "2rem" }}>
        <h3>Create Prescription</h3>
        <div className="dashboard-grid">
          <input
            placeholder="Patient Name"
            onChange={(e) => setP({ ...p, patientName: e.target.value })}
          />
          <input
            placeholder="Medicine"
            onChange={(e) => setP({ ...p, medicine: e.target.value })}
          />
          <input
            placeholder="Dosage"
            onChange={(e) => setP({ ...p, dosage: e.target.value })}
          />
        </div>
        <button className="primary mt-4" onClick={create}>
          Create Prescription
        </button>
      </section>

      <section>
        <h3>My Prescriptions</h3>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>Medicine</th>
                <th>Dosage</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {list.length > 0 ? (
                list.map((pr) => (
                  <tr key={pr.id}>
                    <td>{pr.patientName}</td>
                    <td>{pr.medicine}</td>
                    <td>{pr.dosage}</td>
                    <td>
                      <span
                        style={{
                          padding: "0.25rem 0.5rem",
                          borderRadius: "999px",
                          fontSize: "0.75rem",
                          fontWeight: "bold",
                          backgroundColor: pr.verified ? "#dcfce7" : "#fef9c3",
                          color: pr.verified ? "#166534" : "#854d0e",
                        }}
                      >
                        {pr.verified ? "Verified" : "Pending"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center text-muted">
                    No prescriptions found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
