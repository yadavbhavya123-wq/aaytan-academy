// src/pages/Teacher/TeacherClasses.tsx
import { useEffect, useState } from "react";
import React from "react";
import { db } from "../../services/firebase";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { User } from "../../types";
interface Props { user: User; }

export default function TeacherClasses({ user }: Props) {
  const [classes, setClasses] = useState<string[]>([]);

  useEffect(() => {
    const q = query(collection(db, "classes"), where("assignedTo", "==", user.id));
    const unsub = onSnapshot(q, snap => {
      const list: string[] = [];
      snap.forEach(doc => list.push(doc.data().name));
      setClasses(list);
    });
    return () => unsub();
  }, [user.id]);

  return (
    <div style={pageStyle}>
      <h2 style={titleStyle}>My Classes</h2>
      {classes.length === 0 && <p>No classes assigned.</p>}
      <ul style={{ color: "#fff" }}>{classes.map(c => <li key={c}>{c}</li>)}</ul>
    </div>
  );
}

const pageStyle: React.CSSProperties = { maxWidth: 520, margin: "auto", padding: 30 };
const titleStyle: React.CSSProperties = { color: "#ffb3b3", marginBottom: 25, textAlign: "center" };