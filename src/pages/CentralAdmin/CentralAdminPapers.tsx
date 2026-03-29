import { useState } from "react";
import { db } from "../../services/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const CLASSES = ["8", "9", "10", "11", "12"];
const RECIPIENTS = ["Teachers", "Students", "All"];

export default function CentralAdminPapers() {
  const [selectedClass, setSelectedClass] = useState("8");
  const [recipient, setRecipient] = useState("Students");
  const [paperName, setPaperName] = useState("");
  const [date, setDate] = useState("");
  const [copies, setCopies] = useState("");
  const [status, setStatus] = useState("");

  const handleSend = async () => {
    if (!paperName || !date || !copies) {
      setStatus("❌ Fill all fields");
      return;
    }

    try {
      await addDoc(collection(db, "papers"), {
        class: selectedClass,
        recipient,
        paperName,
        date,
        copies,
        createdAt: serverTimestamp(),
      });

      setPaperName("");
      setDate("");
      setCopies("");
      setStatus("✅ Paper info saved");
    } catch (err) {
      console.error(err);
      setStatus("❌ Failed to save");
    }
  };

  return (
    <div style={pageStyle}>
      <h2 style={titleStyle}>Assign Papers</h2>

      <select
        style={selectStyle}
        value={selectedClass}
        onChange={(e) => setSelectedClass(e.target.value)}
      >
        <option value="ALL">All Classes</option>
        {CLASSES.map((c) => (
          <option key={c} value={c}>
            Class {c}
          </option>
        ))}
      </select>

      <select
        style={selectStyle}
        value={recipient}
        onChange={(e) => setRecipient(e.target.value)}
      >
        {RECIPIENTS.map((r) => (
          <option key={r} value={r}>
            {r}
          </option>
        ))}
      </select>

      <input
        style={inputStyle}
        placeholder="Paper Name"
        value={paperName}
        onChange={(e) => setPaperName(e.target.value)}
      />

      <input
        style={inputStyle}
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <input
        style={inputStyle}
        type="number"
        placeholder="Number of Copies"
        value={copies}
        onChange={(e) => setCopies(e.target.value)}
      />

      <button style={buttonStyle} onClick={handleSend}>
        Save
      </button>

      {status && <p style={{ marginTop: 15 }}>{status}</p>}
    </div>
  );
}

/* ===== Styles ===== */

const pageStyle: React.CSSProperties = {
  maxWidth: 520,
  margin: "auto",
  padding: 30,
  background: "rgba(255,255,255,0.06)",
  borderRadius: 20,
  boxShadow: "0 0 25px rgba(118,0,0,0.6)",
};

const titleStyle: React.CSSProperties = {
  color: "#ffb3b3",
  marginBottom: 25,
  textAlign: "center",
};

const selectStyle: React.CSSProperties = {
  width: "100%",
  padding: 14,
  borderRadius: 12,
  marginBottom: 15,
  background: "rgba(0,0,0,0.4)",
  color: "#fff",
  border: "1px solid #760000",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: 14,
  borderRadius: 12,
  marginBottom: 15,
  background: "rgba(0,0,0,0.4)",
  color: "#fff",
  border: "1px solid #760000",
};

const buttonStyle: React.CSSProperties = {
  width: "100%",
  padding: 16,
  borderRadius: 14,
  background: "linear-gradient(90deg,#760000,#ffb3b3)",
  border: "none",
  fontWeight: "bold",
  cursor: "pointer",
};