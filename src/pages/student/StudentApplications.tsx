import { useEffect, useState } from "react";
import { db, auth } from "../../services/firebase";
import {
  collection,
  addDoc,
  onSnapshot,
  serverTimestamp,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import type { Application } from "../../types";

export default function StudentApplications() {
  const [list, setList] = useState<Application[]>([]);
  const [reason, setReason] = useState("");
  const [type, setType] = useState<Application["type"]>("Leave");
  const [filter, setFilter] = useState<"All" | "Pending" | "Approved">("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [editId, setEditId] = useState<string | null>(null);

  useEffect(() => {
    const currentUser = auth.currentUser;
    if (!currentUser) return;

    const unsub = onSnapshot(collection(db, "applications"), (snap) => {
      const data: Application[] = snap.docs
        .map((d) => ({
          id: d.id,
          ...(d.data() as Omit<Application, "id">),
        }))
        .filter((a) => a.studentId === currentUser.uid);

      setList(data);
    });

    return () => unsub();
  }, []);

  const submit = async () => {
    const currentUser = auth.currentUser;
    if (!currentUser || !reason) return;

    if (editId) {
      await updateDoc(doc(db, "applications", editId), {
        type,
        reason,
        from: fromDate,
        to: toDate,
      });
      setEditId(null);
    } else {
      await addDoc(collection(db, "applications"), {
        studentId: currentUser.uid,
        name: currentUser.email || "Student",
        type,
        reason,
        from: fromDate || new Date().toISOString().slice(0, 10),
        to: toDate || new Date().toISOString().slice(0, 10),
        status: "Pending",
        createdAt: serverTimestamp(),
      });
    }

    setReason("");
  };

  const handleDelete = async (id: string) => {
    await deleteDoc(doc(db, "applications", id));
  };

  return (
    <div style={{ color: "#fff" }}>
      <h2 style={{ marginBottom: 15, display: "flex", alignItems: "center", gap: 8 }}>
        My Applications
      </h2>

      {/* FORM CARD */}
      <div
        style={{
          display: "flex",
          flexWrap: "nowrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 10,
          padding: 15,
          borderRadius: 12,
          background: "linear-gradient(135deg,#1a0000,#2a0000)",
          border: "1px solid rgba(255,255,255,0.05)",
          boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
          marginBottom: 20,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "nowrap", width: "100%" }}>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as Application["type"])}
            style={{
              background: "#fff",
              color: "#000",
              padding: "8px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              outline: "none",
              width: "140px",
            }}
          >
            <option value="Leave">Leave</option>
            <option value="Meeting">Meeting</option>
            <option value="Other">Other</option>
          </select>

          <input
            placeholder="Reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            style={{
              background: "#fff",
              color: "#000",
              padding: "8px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              outline: "none",
              width: "180px",
            }}
          />

          {type === "Leave" && (
            <>
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", fontSize: 12, color: "#fff", width: "130px" }}>
                <span style={{ marginBottom: 4, opacity: 0.8 }}>From</span>
                <input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  style={{ padding: "6px", borderRadius: 6, background: "#fff", color: "#000", border: "1px solid #ccc", outline: "none", width: "130px" }}
                />
              </div>

              <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", fontSize: 12, color: "#fff", width: "130px" }}>
                <span style={{ marginBottom: 4, opacity: 0.8 }}>To</span>
                <input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  style={{ padding: "6px", borderRadius: 6, background: "#fff", color: "#000", border: "1px solid #ccc", outline: "none", width: "130px" }}
                />
              </div>
            </>
          )}

          {type === "Meeting" && (
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", fontSize: 12, color: "#fff", width: "220px" }}>
              <span style={{ marginBottom: 4, opacity: 0.8 }}>Date & Time</span>
              <input
                type="datetime-local"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                style={{ padding: "6px", borderRadius: 6, background: "#fff", color: "#000", border: "1px solid #ccc", outline: "none", width: "220px" }}
              />
            </div>
          )}
        </div>

        <button
          onClick={submit}
          style={{
            padding: "8px 16px",
            borderRadius: "8px",
            border: "none",
            background: "linear-gradient(90deg,#760000,#ff4d4d)",
            color: "#fff",
            cursor: "pointer",
            fontWeight: "bold",
            transition: "0.2s",
            whiteSpace: "nowrap",
          }}
          onMouseEnter={(e)=> e.currentTarget.style.transform="scale(1.05)"}
          onMouseLeave={(e)=> e.currentTarget.style.transform="scale(1)"}
        >
          Apply
        </button>
      </div>

      <div style={{ marginBottom: 10, display: "flex", gap: 10 }}>
        {["All", "Pending", "Approved"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f as any)}
            style={{
              padding: "6px 12px",
              borderRadius: 8,
              border: "none",
              background: filter === f ? "#760000" : "#333",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* APPLICATION LIST */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {list.length === 0 && (
          <div style={{ opacity: 0.6, textAlign: "center", marginTop: 40 }}>
            No applications yet
          </div>
        )}
        {list
          .filter((a) => filter === "All" || a.status === filter)
          .map((a) => (
          <div
            key={a.id}
            style={{
              padding: 15,
              borderRadius: 12,
              background: "linear-gradient(135deg,#120000,#1f0000)",
              boxShadow: "0 4px 12px rgba(0,0,0,0.5)",
              transition: "0.2s",
              cursor: "pointer",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              transform: "scale(1)",
            }}
            onMouseEnter={(e)=> e.currentTarget.style.transform="scale(1.02)"}
            onMouseLeave={(e)=> e.currentTarget.style.transform="scale(1)"}
          >
            <div>
              <div style={{ fontWeight: "bold", fontSize: 15 }}>
                {a.type}
              </div>
              <div style={{ fontSize: 13, opacity: 0.8, marginTop: 4 }}>
                {a.reason}
              </div>
            </div>

            <div
              style={{
                padding: "6px 10px",
                borderRadius: 20,
                fontSize: 12,
                background:
                  a.status === "Approved"
                    ? "#0f5132"
                    : a.status === "Rejected"
                    ? "#842029"
                    : "#664d03",
                color: "#fff",
              }}
            >
              {a.status}
            </div>

            <div style={{ display: "flex", gap: 8, marginLeft: 10 }}>
              <button
                onClick={() => {
                  setEditId(a.id);
                  setReason(a.reason);
                  setType(a.type);
                  setFromDate(a.from);
                  setToDate(a.to);
                }}
                style={{
                  padding: "4px 8px",
                  borderRadius: 6,
                  border: "none",
                  background: "#444",
                  color: "#fff",
                  cursor: "pointer",
                }}
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(a.id)}
                style={{
                  padding: "4px 8px",
                  borderRadius: 6,
                  border: "none",
                  background: "#842029",
                  color: "#fff",
                  cursor: "pointer",
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}