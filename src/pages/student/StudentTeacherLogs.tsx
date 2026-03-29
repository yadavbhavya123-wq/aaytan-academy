import { useEffect, useState } from "react";
import { db, auth } from "../../services/firebase";
import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  doc,
  getDoc,
} from "firebase/firestore";
import { User } from "../../types";

interface TeacherLog {
  id: string;
  teacherId: string;
  standard: string;
  board: string;
  topic: string;
  date: any;
}

export default function StudentTeacherLogs() {
  const [logs, setLogs] = useState<TeacherLog[]>([]);
  const [standard, setStandard] = useState<string>("");
  const [loading, setLoading] = useState(true);

  // 🔐 Get user standard from Firestore
  useEffect(() => {
    const fetchUser = async () => {
      const currentUser = auth.currentUser;
      if (!currentUser) return;

      const ref = doc(db, "users", currentUser.uid);
      const snap = await getDoc(ref);

      if (snap.exists()) {
        const data = snap.data() as User;
        setStandard(data.standard || "");
      }
    };

    fetchUser();
  }, []);

  // 📡 Fetch logs based on standard
  useEffect(() => {
    if (!standard) return;

    const q = query(
      collection(db, "teacherLogs"),
      where("standard", "==", standard),
      orderBy("date", "desc")
    );

    const unsub = onSnapshot(q, (snap) => {
      const list: TeacherLog[] = snap.docs.map((doc) => ({
        id: doc.id,
        ...(doc.data() as Omit<TeacherLog, "id">),
      }));

      setLogs(list);
      setLoading(false);
    });

    return () => unsub();
  }, [standard]);

  if (loading) {
    return <p style={{ color: "#fff" }}>Loading logs...</p>;
  }

  return (
    <div style={pageStyle}>
      <h2 style={titleStyle}>Teacher Logs</h2>

      {logs.length === 0 && <p>No logs yet</p>}

      {logs.map((log) => (
        <div key={log.id} style={cardStyle}>
          <p><strong>Teacher ID:</strong> {log.teacherId}</p>
          <p><strong>Board:</strong> {log.board}</p>
          <p><strong>Topic:</strong> {log.topic}</p>

          {log.date?.toDate && (
            <small style={{ opacity: 0.7 }}>
              {log.date.toDate().toLocaleDateString()}
            </small>
          )}
        </div>
      ))}
    </div>
  );
}

/* ===== STYLES ===== */
const pageStyle: React.CSSProperties = {
  maxWidth: 520,
  margin: "auto",
  padding: 30,
};

const titleStyle: React.CSSProperties = {
  color: "#ffb3b3",
  marginBottom: 25,
  textAlign: "center",
};

const cardStyle: React.CSSProperties = {
  background: "rgba(118,0,0,0.3)",
  padding: 18,
  borderRadius: 16,
  marginBottom: 15,
  color: "#fff",
};