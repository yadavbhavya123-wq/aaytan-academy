// src/pages/CentralAdmin/CentralAdminTeacherAttendance.tsx
import { useEffect, useState } from "react";
import { db } from "../../services/firebase";
import { collection, addDoc, query, onSnapshot, orderBy } from "firebase/firestore";
import { User } from "../../types";

interface Props { user: User; }

export default function CentralAdminAttendance({ user }: Props) {
  const [teachers, setTeachers] = useState<{ id: string; name: string; present: boolean }[]>([]);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const q = query(collection(db, "users"), orderBy("name"));
    const unsub = onSnapshot(q, snap => {
      const list: any[] = [];
      snap.forEach(doc => {
        if (doc.data().role === "teacher") list.push({ id: doc.id, name: doc.data().name, present: false });
      });
      setTeachers(list);
    });
    return () => unsub();
  }, []);

  const handleSave = async () => {
    try {
      for (const t of teachers) {
        await addDoc(collection(db, "teacherAttendance"), { teacherId: t.id, present: t.present, date: new Date() });
      }
      setStatus("✅ Attendance saved");
    } catch { setStatus("❌ Failed"); }
  };

  return (
    <>
      <div style={pageStyle}>
        <h2 style={titleStyle}>Teacher Attendance</h2>
        {teachers.map(t => (
          <div key={t.id} style={cardStyle}>
            <span>{t.name}</span>
            <input type="checkbox" checked={t.present} onChange={e => setTeachers(prev => prev.map(x => x.id === t.id ? { ...x, present: e.target.checked } : x))} />
          </div>
        ))}
        <button style={buttonStyle} onClick={handleSave}>Save Attendance</button>
        {status && <p style={{ marginTop: 10 }}>{status}</p>}
      </div>
    </>
  );
}

const pageStyle: React.CSSProperties = { maxWidth: 520, margin: "auto", padding: 30 };
const titleStyle: React.CSSProperties = { color: "#ffb3b3", marginBottom: 25, textAlign: "center" };
const cardStyle: React.CSSProperties = { display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(118,0,0,0.3)", padding: 14, borderRadius: 12, marginBottom: 12, color: "#fff" };
const buttonStyle: React.CSSProperties = { width: "100%", padding: 14, borderRadius: 12, background: "#760000", border: "none", color: "#fff", fontWeight: "bold", cursor: "pointer" };