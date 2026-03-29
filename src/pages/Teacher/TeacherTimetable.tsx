// src/pages/Teacher/TeacherTimetable.tsx
import { useEffect, useState } from "react";
import { db } from "../../services/firebase";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import { User } from "../../types";

interface Props { user: User; }

export default function TeacherTimetable({ user }: Props) {
  const [timetables, setTimetables] = useState<{ id: string; class: string; link: string; }[]>([]);

  useEffect(() => {
    const q = query(collection(db, "timetables"), orderBy("updatedAt", "desc"));
    const unsub = onSnapshot(q, snap => {
      const list: any[] = [];
      snap.forEach(doc => list.push({ id: doc.id, ...doc.data() }));
      setTimetables(list);
    });
    return () => unsub();
  }, []);

  return (
    <div style={pageStyle}>
        <h2 style={titleStyle}>Class Timetables</h2>
        {timetables.length === 0 && <p>No timetables uploaded yet.</p>}
        {timetables.map(tt => (
          <div key={tt.id} style={cardStyle}>
            <p>Class: {tt.class}</p>
            <a href={tt.link} target="_blank" rel="noreferrer" style={{ color: "#ffb3b3" }}>View Timetable</a>
          </div>
        ))}
      </div>
  );
}

const pageStyle: React.CSSProperties = { maxWidth: 520, margin: "auto", padding: 30 };
const titleStyle: React.CSSProperties = { color: "#ffb3b3", marginBottom: 25, textAlign: "center" };
const cardStyle: React.CSSProperties = { background: "rgba(118,0,0,0.3)", padding: 18, borderRadius: 16, marginBottom: 15, color: "#fff" };