import { useEffect, useState } from "react";
import { collection, query, orderBy, onSnapshot, doc, getDoc } from "firebase/firestore";
import { db, auth } from "../../services/firebase";
import { Notification } from "../../types";

export default function StudentNotifications() {
  const [list, setList] = useState<Notification[]>([]);

  useEffect(() => {
    const fetchAndListen = async () => {
      const currentUser = auth.currentUser;
      if (!currentUser) return;

      // 🔥 Get user data
      const snap = await getDoc(doc(db, "users", currentUser.uid));
      if (!snap.exists()) return;

      const user = snap.data();

      const q = query(
        collection(db, "notifications"),
        orderBy("createdAt", "desc")
      );

      const unsub = onSnapshot(q, (snap) => {
        const data = snap.docs
          .map((d) => ({ id: d.id, ...d.data() } as Notification))
          .filter((n) =>
            (!n.targetUserId || n.targetUserId === currentUser.uid) &&
            (!n.targetBatchId || n.targetBatchId === user.batchId) &&
            (!n.targetRole || n.targetRole === user.role)
          );

        setList(data);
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
      <h2 style={{ color: "#ffb3b3" }}>Notifications</h2>

      {list.length === 0 && <p>No notifications</p>}

      {list.map((n) => (
        <div key={n.id} style={card}>
          <strong>{n.title}</strong>
          <p>{n.message}</p>
        </div>
      ))}
    </div>
  );
}

const card: React.CSSProperties = {
  background: "rgba(255,255,255,0.08)",
  padding: 16,
  borderRadius: 12,
  marginBottom: 12,
  color: "#fff",
};