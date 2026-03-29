// src/pages/student/StudentMaterial.tsx
import { useEffect, useState } from "react";
import { db } from "../../services/firebase";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";

interface Material {
  id: string;
  title: string;
  teacherName: string;
  notes?: string;
  fileUrl: string;
  createdAt?: any;
}

export default function StudentMaterial() {
  const [materials, setMaterials] = useState<Material[]>([]);

  useEffect(() => {
    const q = query(collection(db, "materials"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, snap => {
      const list: Material[] = snap.docs.map(doc => ({
        id: doc.id,
        ...(doc.data() as Omit<Material, "id">),
      }));
      setMaterials(list);
    });
    return () => unsub();
  }, []);

  return (
    <div style={page}>
      <h2 style={title}>📚 Study Materials</h2>
      {materials.length === 0 && <p style={{ opacity: 0.7 }}>No materials uploaded yet</p>}

      {materials.map(m => (
        <div key={m.id} style={card}>
          <p><strong>Title:</strong> {m.title}</p>
          <p><strong>Teacher:</strong> {m.teacherName}</p>
          {m.notes && <p><strong>Notes:</strong> {m.notes}</p>}
          <a href={m.fileUrl} target="_blank" rel="noreferrer" style={link}>📄 Download / View File</a>
          {m.createdAt?.toDate && <p style={date}>{m.createdAt.toDate().toLocaleString()}</p>}
        </div>
      ))}
    </div>
  );
}

const page: React.CSSProperties = { maxWidth: 700, margin: "auto" };
const title: React.CSSProperties = { color: "#ffb3b3", marginBottom: 25 };
const card: React.CSSProperties = { background: "rgba(118,0,0,0.25)", padding: 16, borderRadius: 14, marginBottom: 14, color: "#fff" };
const link: React.CSSProperties = { display: "inline-block", marginTop: 8, color: "#ffb3b3", textDecoration: "none" };
const date: React.CSSProperties = { fontSize: 12, opacity: 0.6, marginTop: 6 };