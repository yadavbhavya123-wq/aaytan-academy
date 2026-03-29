import { useEffect, useState } from "react";
import { db, auth } from "../../services/firebase";
import { collection, query, where, onSnapshot } from "firebase/firestore";

export default function StudentApplicationsList() {
  const [list, setList] = useState<any[]>([]);

  useEffect(() => {
    const currentUser = auth.currentUser;
    if (!currentUser) return;

    const q = query(
      collection(db, "applications"),
      where("studentId", "==", currentUser.uid)
    );

    const unsub = onSnapshot(q, (snap) => {
      setList(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });

    return () => unsub();
  }, []);

  return (
    <div>
      <h2 style={{ color: "#ffb3b3" }}>My Applications</h2>

      {list.length === 0 && (
        <p style={{ color: "#fff" }}>No applications found.</p>
      )}

      {list.map((app) => (
        <div key={app.id} style={card}>
          <strong>{app.type}</strong>
          <p>{app.reason}</p>
          <small>
            {app.from} → {app.to}
          </small>
          <p>
            Status: <b>{app.status}</b>
          </p>
        </div>
      ))}
    </div>
  );
}

const card: React.CSSProperties = {
  background: "rgba(255,255,255,0.06)",
  padding: 15,
  borderRadius: 14,
  marginBottom: 15,
  color: "#fff",
};