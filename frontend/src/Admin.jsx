import { useEffect, useState } from "react";
import { get, logout } from "./api";

export default function Admin({ user, setStep }) {
  const [prescriptions, setPrescriptions] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadPrescriptions();
    loadUsers();
  }, [user.username]);

  async function loadPrescriptions() {
    try {
      const res = await get(
        "/prescription/all?username=" + encodeURIComponent(user.username)
      );
      setPrescriptions(Array.isArray(res) ? res : []);
    } catch {
      alert("Failed to load prescriptions");
    }
  }

  async function loadUsers() {
    try {
      const res = await get(
        "/prescription/users/all?username=" + encodeURIComponent(user.username)
      );
      setUsers(Array.isArray(res) ? res : []);
    } catch {
      alert("Failed to load users");
    }
  }

  async function doLogout() {
    await logout(user.username);
    setStep("login");
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h2>Admin Dashboard</h2>
          <p className="text-muted">System Administration</p>
        </div>
        <button
          className="secondary"
          style={{ width: "auto" }}
          onClick={doLogout}
        >
          Logout
        </button>
      </header>

      <section style={{ marginBottom: "3rem" }}>
        <h3>All Prescriptions</h3>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Status</th>
                <th>Integrity</th>
              </tr>
            </thead>
            <tbody>
              {prescriptions.length > 0 ? (
                prescriptions.map((p) => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td>{p.patientName}</td>
                    <td>{p.createdBy}</td>
                    <td>
                      <span
                        style={{
                          padding: "0.25rem 0.5rem",
                          borderRadius: "999px",
                          fontSize: "0.75rem",
                          fontWeight: "bold",
                          backgroundColor: p.verified ? "#dcfce7" : "#fef9c3",
                          color: p.verified ? "#166534" : "#854d0e",
                        }}
                      >
                        {p.verified ? "Verified" : "Pending"}
                      </span>
                    </td>
                    <td>
                      <span
                        style={{
                          fontWeight: "bold",
                          color: p.integrity === "OK" ? "#16a34a" : "#dc2626",
                        }}
                      >
                        {p.integrity || "UNKNOWN"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center text-muted">
                    No prescriptions found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h3>All Registered Users</h3>
        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th>Username</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? (
                users.map((u) => (
                  <tr key={u.username}>
                    <td>{u.username}</td>
                    <td>
                      <span
                        style={{
                          fontSize: "0.875rem",
                          textTransform: "lowercase",
                          background: "#f3f4f6",
                          padding: "0.125rem 0.5rem",
                          borderRadius: "4px",
                        }}
                      >
                        {u.role}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="2" className="text-center text-muted">
                    No users found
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
