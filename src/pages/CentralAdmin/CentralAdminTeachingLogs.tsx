import { useEffect, useState } from "react";
import { db } from "../../services/firebase";
import { collection, query, where, orderBy, onSnapshot } from "firebase/firestore";
import { User } from "../../types";

interface Props {
  user: User;
}

interface TeacherLog {
  id: string;
  teacherId: string;
  standard: string;
  board: string;
  topic: string;
  date: any;
}

export default function StudentTeacherLogs({ user }: Props) {
  const [logs, setLogs] = useState<TeacherLog[]>([]);

  useEffect(() => {
    if (!user.standard) return;

    const q = query(
      collection(db, "teacherLogs"),
      where("standard", "==", user.standard),
      orderBy("date", "desc")
    );

    const unsubscribe = onSnapshot(q, (snap) => {
      const list: TeacherLog[] = [];
      snap.forEach((doc) =>
        list.push({ id: doc.id, ...(doc.data() as Omit<TeacherLog, "id">) })
      );
      setLogs(list);
    });

    return () => unsubscribe();
  }, [user.standard]);

  return (
    <div style={pageStyle}>
      <h2 style={titleStyle}>Teacher Logs (Your Standard)</h2>

      {logs.length === 0 && <p>No logs yet</p>}

      {logs.map((log) => (
        <div key={log.id} style={cardStyle}>
          <p><strong>Teacher ID:</strong> {log.teacherId}</p>
          <p><strong>Board:</strong> {log.board}</p>
          <p><strong>Topic:</strong> {log.topic}</p>

          {log.date?.toDate && (
            <small style={{ opacity: 0.7 }}>
              Date: {log.date.toDate().toLocaleDateString()}
            </small>
          )}
        </div>
      ))}
    </div>
  );
}

/* ===== Styles ===== */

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