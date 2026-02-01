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
    <>
      <h2>Admin Dashboard</h2>

      {/* ================= PRESCRIPTIONS ================= */}
      <h3>All Prescriptions</h3>

      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Verified</th>
            <th>Integrity</th>
          </tr>
        </thead>
        <tbody>
          {prescriptions.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.patientName}</td>
              <td>{p.createdBy}</td>
              <td>{p.verified ? "YES" : "NO"}</td>
              <td
                style={{
                  color: p.integrity === "OK" ? "green" : "red",
                  fontWeight: "bold"
                }}
              >
                {p.integrity || "UNKNOWN"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ================= USERS ================= */}
      <h3 style={{ marginTop: 30 }}>All Users</h3>

      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Username</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.username}>
              <td>{u.username}</td>
              <td>{u.role}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <br />
      <button onClick={doLogout}>Logout</button>
    </>
  );
}
