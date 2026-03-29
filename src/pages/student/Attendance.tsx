import { useEffect, useState } from "react";
import { db, auth } from "../../services/firebase";
import { collection, onSnapshot } from "firebase/firestore";
import type { Attendance } from "../../types";

export default function Attendance() {
  const [records, setRecords] = useState<Attendance[]>([]);

  useEffect(() => {
    const currentUser = auth.currentUser;

    if (!currentUser) return;

    const unsub = onSnapshot(collection(db, "attendance"), (snap) => {
      const data = snap.docs
        .map((doc) => ({
          id: doc.id,
          ...(doc.data() as Omit<Attendance, "id">),
        }))
        .filter((a) => a.studentId === currentUser.uid);

      setRecords(data);
    });

    return () => unsub();
  }, []);

  return (
    <div style={{ color: "#fff" }}>
      <h2>My Attendance</h2>

      {records.length === 0 && <p>No attendance records.</p>}

      {records.map((r) => (
        <div
          key={r.id}
          style={{
            background: "#2a2a2a",
            padding: 10,
            marginTop: 8,
            borderRadius: 8,
          }}
        >
          {r.date} — {r.status}
        </div>
      ))}
    </div>
  );
}