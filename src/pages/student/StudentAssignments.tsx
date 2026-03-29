import { useEffect, useState } from "react";
import { collection, query, where, orderBy, onSnapshot, doc, getDoc } from "firebase/firestore";
import { db, auth } from "../../services/firebase";

interface Assignment {
  id: string;
  title: string;
  notes: string;
  standard: string;
  board: string;
  teacherName: string;
  dueDate: string;
}

export default function StudentAssignments() {
  const [assignments, setAssignments] = useState<Assignment[]>([]);

  useEffect(() => {
    const fetchAndListen = async () => {
      const currentUser = auth.currentUser;
      if (!currentUser) return;

      // 🔥 Get user data from Firestore
      const userSnap = await getDoc(doc(db, "users", currentUser.uid));

      if (!userSnap.exists()) return;

      const userData = userSnap.data();
      const standard = userData.standard;
      const board = userData.board;

      if (!standard || !board) return;

      const q = query(
        collection(db, "assignments"),
        where("standard", "==", standard),
        where("board", "==", board),
        orderBy("dueDate", "asc")
      );

      const unsub = onSnapshot(q, (snap) => {
        setAssignments(
          snap.docs.map((doc) => ({
            id: doc.id,
            ...(doc.data() as Omit<Assignment, "id">),
          }))
        );
      });

      return unsub;
    };

    let unsubscribe: any;

    fetchAndListen().then((unsub) => {
      unsubscribe = unsub;
    });

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  return (
    <div style={{ color: "#fff" }}>
      <h2>📚 Assignments</h2>

      {assignments.map((a) => (
        <div key={a.id} style={card}>
          <h3>{a.title}</h3>
          <p>{a.notes}</p>
          <small>
            {a.teacherName} • Due: {a.dueDate}
          </small>
        </div>
      ))}

      {!assignments.length && <p>No assignments available</p>}
    </div>
  );
}

const card: React.CSSProperties = {
  background: "rgba(255,255,255,0.06)",
  padding: 18,
  borderRadius: 14,
  marginBottom: 16,
};