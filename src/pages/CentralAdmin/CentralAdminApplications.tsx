import { useEffect, useState } from "react";
import { db } from "../../services/firebase";
import {
  collection,
  onSnapshot,
  updateDoc,
  doc,
} from "firebase/firestore";
import type { Application } from "../../types";

export default function CentralAdminApplications() {
  const [list, setList] = useState<Application[]>([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "applications"), (snap) => {
      const data: Application[] = snap.docs.map((d) => {
        const raw = d.data() as any;

        return {
          id: d.id,
          studentId: raw.studentId ?? "",
          name: raw.name ?? "Unknown",
          type: raw.type ?? "Other",
          reason: raw.reason ?? "",
          from: raw.from ?? "",
          to: raw.to ?? "",
          status: raw.status ?? "Pending",
          createdAt: raw.createdAt,
        };
      });

      setList(data);
    });

    return () => unsub();
  }, []);

  const updateStatus = async (id: string, status: Application["status"]) => {
    try {
      await updateDoc(doc(db, "applications", id), { status });
    } catch (err) {
      console.error("Failed updating status:", err);
    }
  };

  return (
    <div>
      <h2 style={{ color: "#ffb3b3", marginBottom: 20 }}>
        Student Applications
      </h2>

      {list.length === 0 && <p>No applications found</p>}

      {list.map((app) => (
        <div
          key={app.id}
          style={{
            border: "1px solid #760000",
            borderRadius: 12,
            padding: 16,
            marginBottom: 14,
            background: "rgba(118,0,0,0.15)",
          }}
        >
          <strong>{app.name}</strong>
          <p>Type: {app.type}</p>
          <p>Reason: {app.reason}</p>
          <p>
            From: {app.from} → To: {app.to}
          </p>
          <p>Status: {app.status}</p>

          {app.status === "Pending" && (
            <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
              <button
                onClick={() => updateStatus(app.id, "Approved")}
                style={approveBtn}
              >
                Approve
              </button>

              <button
                onClick={() => updateStatus(app.id, "Rejected")}
                style={rejectBtn}
              >
                Reject
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

const approveBtn: React.CSSProperties = {
  padding: "8px 14px",
  borderRadius: 8,
  background: "#2ecc71",
  border: "none",
  cursor: "pointer",
  color: "#fff",
  fontWeight: 600,
};

const rejectBtn: React.CSSProperties = {
  padding: "8px 14px",
  borderRadius: 8,
  background: "#e74c3c",
  border: "none",
  cursor: "pointer",
  color: "#fff",
  fontWeight: 600,
};