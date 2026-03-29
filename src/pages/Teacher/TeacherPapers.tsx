import { useState, useEffect } from "react";
import { db } from "../../services/firebase";
import { collection, query, where, onSnapshot, orderBy } from "firebase/firestore";
import { User } from "../../types";

interface Props { user: User; }

export default function TeacherPapers({ user }: Props) {
  const [papers, setPapers] = useState<any[]>([]);

  useEffect(() => {
    const q = query(
      collection(db, "papers"),
      where("assignedTo", "array-contains", user.id),
      orderBy("createdAt", "desc")
    );
    const unsubscribe = onSnapshot(q, (snap) => {
      const list: any[] = [];
      snap.forEach(doc => list.push({ id: doc.id, ...doc.data() }));
      setPapers(list);
    });
    return () => unsubscribe();
  }, [user.id]);

  return (
    <div style={{ maxWidth: 520, margin: "auto", padding: 30 }}>
      <h2 style={{ color: "#ffb3b3", marginBottom: 20, textAlign: "center" }}>Assigned Papers</h2>
      {papers.length === 0 && <p>No papers assigned yet</p>}
      {papers.map(p => (
        <div key={p.id} style={{ background: "rgba(118,0,0,0.3)", padding: 18, borderRadius: 14, marginBottom: 15, color: "#fff" }}>
          <p><strong>Standard:</strong> {p.standard}</p>
          <p><strong>Board:</strong> {p.board}</p>
          <p><strong>Date:</strong> {p.date}</p>
          <p><strong>Copies:</strong> {p.copies}</p>
        </div>
      ))}
    </div>
  );
}