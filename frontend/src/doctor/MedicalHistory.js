import { useState } from "react";
import "../styles/doctor.css";

function MedicalHistory() {
  const [patientId, setPatientId] = useState("");
  const [records, setRecords] = useState([]);

  const load = () => {
    fetch(`http://localhost:8080/doctor/actions/history/${patientId}`)
      .then(res => res.json())
      .then(setRecords);
  };

  return (
    <div className="card">
      <h3>Medical History</h3>

      <input placeholder="Patient ID" onChange={e => setPatientId(e.target.value)} />
      <button onClick={load}>View</button>

      <ul>
        {records.map(r => (
          <li key={r.id}>
            <b>{r.visitDate}</b> – {r.diagnosis}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MedicalHistory;
