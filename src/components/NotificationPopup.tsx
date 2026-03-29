import { useEffect, useState } from "react";
import { collection, query, where, onSnapshot, orderBy } from "firebase/firestore";
import { db } from "../services/firebase";
import type { User } from "../types";

interface Props {
  user: User;
  unreadCount: number; // ⭐ make REQUIRED (important fix)
}

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  createdAt?: any;
}

export default function NotificationPopup({ user, unreadCount }: Props) {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  const userId = (user as any).uid || user.id || null;

  useEffect(() => {
    if (!userId) return;

    const q = query(
      collection(db, "notifications"),
      where("targetUserId", "in", [null, userId]),
      orderBy("createdAt", "desc")
    );

    const unsub = onSnapshot(q, snap => {
      const list: NotificationItem[] = [];
      snap.forEach(doc =>
        list.push({ id: doc.id, ...doc.data() } as NotificationItem)
      );
      setNotifications(list);
    });

    return () => unsub();
  }, [userId]);

  return (
    <div style={wrapper}>
      <div style={bell} onClick={() => setOpen(!open)}>
        🔔
        {unreadCount > 0 && <span style={badge}>{unreadCount}</span>}
      </div>

      {open && (
        <div style={popup}>
          <h4 style={{ marginBottom: 10 }}>Notifications</h4>

          {notifications.length === 0 && (
            <p style={{ opacity: 0.6 }}>No notifications</p>
          )}

          {notifications.map(n => (
            <div key={n.id} style={item}>
              <strong>{n.title}</strong>
              <p>{n.message}</p>
              {n.createdAt?.toDate && (
                <small style={{ opacity: 0.6 }}>
                  {n.createdAt.toDate().toLocaleString()}
                </small>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* styles */
const wrapper: React.CSSProperties = { position: "absolute", top: 20, right: 25 };
const bell: React.CSSProperties = { fontSize: 24, cursor: "pointer", position: "relative" };
const badge: React.CSSProperties = { position: "absolute", top: -6, right: -10, background: "red", color: "#fff", borderRadius: "50%", padding: "2px 6px", fontSize: 12 };
const popup: React.CSSProperties = { position: "absolute", top: 35, right: 0, width: 320, maxHeight: 400, overflowY: "auto", background: "#1a0000", padding: 15, borderRadius: 12, boxShadow: "0 0 15px rgba(0,0,0,0.6)", color: "#fff", zIndex: 999 };
const item: React.CSSProperties = { padding: 10, marginBottom: 10, background: "rgba(118,0,0,0.25)", borderRadius: 10 };