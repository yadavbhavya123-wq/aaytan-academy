import { useState } from "react";
import { db } from "../../services/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function CentralAdminAddUser() {
  const [name, setName] = useState("");
  const [enrollment, setEnrollment] = useState("");
  const [role, setRole] = useState<"student" | "teacher" | "centralAdmin">("student");
  const [standard, setStandard] = useState("");
  const [batch, setBatch] = useState("");
  const [status, setStatus] = useState("");

  const handleAddUser = async () => {
    if (!name || !enrollment || !role) {
      setStatus("❌ Fill all fields");
      return;
    }
    

    try {
      await addDoc(collection(db, "users"), {
        id: enrollment,
        name,
        role,
        active: true,
        standard: role === "student" ? standard : null,
        batch: role === "student" ? batch : null,
        createdAt: serverTimestamp(),
      });

      setName("");
      setEnrollment("");
      setStandard("");
      setBatch("");
      setStatus("✅ User added successfully");

    } catch (err) {
      console.error(err);
      setStatus("❌ Failed to add user");
    }
  };

  return (
    <div style={{ maxWidth: 520, margin: "auto", padding: 30 }}>
      <h2 style={{ color: "#ffb3b3", marginBottom: 20 }}>Add New User</h2>

      <input
        placeholder="Full Name"
        value={name}
        onChange={e => setName(e.target.value)}
        style={inputStyle}
      />

      <input
        placeholder="Enrollment ID"
        value={enrollment}
        onChange={e => setEnrollment(e.target.value)}
        style={inputStyle}
      />

      <select
        value={role}
        onChange={e => setRole(e.target.value as "student" | "teacher" | "centralAdmin")}
        style={inputStyle}
      >
        <option value="student">Student</option>
        <option value="teacher">Teacher</option>
        <option value="centralAdmin">Central Admin</option>
      </select>

      {role === "student" && (
        <>
          <input
            placeholder="Standard"
            value={standard}
            onChange={e => setStandard(e.target.value)}
            style={inputStyle}
          />
          <input
            placeholder="Batch"
            value={batch}
            onChange={e => setBatch(e.target.value)}
            style={inputStyle}
          />
        </>
      )}

      <button onClick={handleAddUser} style={buttonStyle}>
        Add User
      </button>

      {status && <p style={{ marginTop: 15 }}>{status}</p>}
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: 14,
  marginBottom: 15,
  borderRadius: 12,
  border: "1px solid #760000",
  background: "rgba(0,0,0,0.4)",
  color: "#fff"
};

const buttonStyle: React.CSSProperties = {
  width: "100%",
  padding: 16,
  borderRadius: 14,
  background: "linear-gradient(90deg,#760000,#ffb3b3)",
  border: "none",
  fontWeight: "bold",
  cursor: "pointer"
};