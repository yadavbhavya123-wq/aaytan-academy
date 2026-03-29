import { useEffect, useRef } from "react";
import { collection, query, orderBy, limit, onSnapshot } from "firebase/firestore";
import { db } from "../services/firebase";
import { User, Notification } from "../types";

interface Props {
  user: User;
}

export default function RealtimeNotifications({ user }: Props) {
  const shown = useRef<Set<string>>(new Set());

  useEffect(() => {
    const q = query(
      collection(db, "notifications"),
      orderBy("createdAt", "desc"),
      limit(10)
    );

    const unsub = onSnapshot(q, snap => {
      snap.docs.forEach(doc => {
        if (shown.current.has(doc.id)) return;

        const data = doc.data() as Partial<Notification>;
const n: Notification = {
  id: doc.id,
  title: data.title ?? "",
  message: data.message ?? "",
  targetUserId: data.targetUserId ?? null,
  targetRole: data.targetRole ?? null,
  targetBatchId: data.targetBatchId ?? null
};

        // 🎯 FILTER
        if (
          (n.targetUserId && n.targetUserId !== user.id) ||
          (n.targetRole && n.targetRole !== user.role) ||
          (n.targetBatchId && n.targetBatchId !== user.batch)
        ) {
          return;
        }

        shown.current.add(doc.id);
        showPopup(n.title, n.message);
      });
    });

    return () => unsub();
  }, [user.id, user.role, user.batch]);

  return null;
}

// 🔔 SIMPLE POPUP
function showPopup(title: string, message: string) {
  const el = document.createElement("div");

  el.innerHTML = `<strong>${title}</strong><br/>${message}`;
  el.style.cssText = `
    position: fixed;
    right: 20px;
    bottom: 20px;
    background: #760000;
    color: white;
    padding: 16px;
    border-radius: 12px;
    box-shadow: 0 0 20px rgba(0,0,0,0.4);
    z-index: 9999;
    animation: slideIn 0.4s ease;
  `;

  document.body.appendChild(el);

  setTimeout(() => {
    el.style.opacity = "0";
    setTimeout(() => el.remove(), 400);
  }, 4000);
}