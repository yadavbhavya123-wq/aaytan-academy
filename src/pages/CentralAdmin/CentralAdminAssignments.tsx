import { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../../services/firebase";

export default function CentralAdminAssignments() {
  const [list, setList] = useState<any[]>([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "assignments"), snap => {
      setList(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    });
    return () => unsub();
  }, []);

  return (
    <div>
      <h2 style={{ color: "#ffb3b3" }}>📂 Assignments Monitor</h2>

      {list.map(a => (
        <div key={a.id} style={row}>
          <b>{a.title}</b> | Std {a.standard} | {a.teacherName}
        </div>
      ))}
    </div>
  );
}

const row: React.CSSProperties = {
  padding: 14,
  marginBottom: 10,
  background: "rgba(118,0,0,0.2)",
  borderRadius: 12,
  color: "#fff",
};