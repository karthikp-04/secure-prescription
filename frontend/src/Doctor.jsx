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
    <>
      <button onClick={logout}>Logout</button>
      <hr />

      <h3>Create Prescription</h3>
      <input
        placeholder="Patient Name"
        onChange={e => setP({ ...p, patientName: e.target.value })}
      />
      <input
        placeholder="Medicine"
        onChange={e => setP({ ...p, medicine: e.target.value })}
      />
      <input
        placeholder="Dosage"
        onChange={e => setP({ ...p, dosage: e.target.value })}
      />

      <br /><br />
      <button onClick={create}>Create Prescription</button>

      <hr />

      <h3>My Prescriptions</h3>
      {list.map(pr => (
        <div key={pr.id} style={{ border: "1px solid black", margin: 8 }}>
          <p>Patient: {pr.patientName}</p>
          <p>Medicine: {pr.medicine}</p>
          <p>Dosage: {pr.dosage}</p>
          <p>Verified: {pr.verified.toString()}</p>
        </div>
      ))}
    </>
  );
}
