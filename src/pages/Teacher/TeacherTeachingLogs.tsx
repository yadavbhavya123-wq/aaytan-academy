// src/pages/Teacher/TeacherTeachingLogs.tsx
import { useState } from "react";
import { db } from "../../services/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { User } from "../../types";

interface Props { user: User; }

const STANDARDS = ["8", "9", "10", "11", "12"];
const BOARDS = ["CBSE", "State", "Other"];

export default function TeacherLogs({ user }: Props) {
  const [date, setDate] = useState("");
  const [standard, setStandard] = useState(STANDARDS[0]);
  const [board, setBoard] = useState(BOARDS[0]);
  const [topic, setTopic] = useState("");
  const [assignment, setAssignment] = useState("");
  const [status, setStatus] = useState("");

  const handleAddLog = async () => {
    if (!date || !topic) {
      setStatus("❌ Fill Date and Topic");
      return;
    }
    try {
      await addDoc(collection(db, "teacherLogs"), {
        date,
        standard,
        board,
        topic,
        assignmentGiven: assignment,
        teacherId: user.id,
        createdAt: serverTimestamp(),
      });
      setTopic(""); setAssignment(""); setStatus("✅ Log added");
    } catch(err){
      console.error(err);
      setStatus("❌ Failed to add log");
    }
  };

  return (
    <div style={{ maxWidth:520, margin:"auto", padding:30, background:"rgba(255,255,255,0.06)", borderRadius:20, boxShadow:"0 0 25px rgba(118,0,0,0.6)" }}>
        <h2 style={{ color:"#ffb3b3", textAlign:"center", marginBottom:20 }}>Add Teaching Log</h2>

        <input type="date" value={date} onChange={e=>setDate(e.target.value)} style={inputStyle}/>
        <select value={standard} onChange={e=>setStandard(e.target.value)} style={inputStyle}>
          {STANDARDS.map(s=> <option key={s} value={s}>Class {s}</option>)}
        </select>
        <select value={board} onChange={e=>setBoard(e.target.value)} style={inputStyle}>
          {BOARDS.map(b=> <option key={b} value={b}>{b}</option>)}
        </select>
        <input placeholder="Topic taught" value={topic} onChange={e=>setTopic(e.target.value)} style={inputStyle}/>
        <input placeholder="Assignment given (optional)" value={assignment} onChange={e=>setAssignment(e.target.value)} style={inputStyle}/>

        <button onClick={handleAddLog} style={buttonStyle}>Add Log</button>
        {status && <p style={{ marginTop:15 }}>{status}</p>}
      </div>
  );
}

const inputStyle: React.CSSProperties = { width:"100%", padding:14, marginBottom:15, borderRadius:12, border:"1px solid #760000", background:"rgba(0,0,0,0.4)", color:"#fff" };
const buttonStyle: React.CSSProperties = { width:"100%", padding:16, borderRadius:14, background:"linear-gradient(90deg,#760000,#ffb3b3)", border:"none", fontWeight:"bold", cursor:"pointer" };