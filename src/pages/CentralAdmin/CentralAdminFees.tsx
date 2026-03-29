import { useEffect, useState } from "react";
import { db } from "../../services/firebase";
import { collection, onSnapshot, updateDoc, doc } from "firebase/firestore";
import type { Fee } from "../../types";

export default function CentralAdminFees() {
  const [list, setList] = useState<Fee[]>([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "fees"), snap => {
      const data = snap.docs.map(d => ({
        id: d.id,
        ...(d.data() as Omit<Fee, "id">),
      }));
      setList(data);
    });

    return () => unsub();
  }, []);

  const markPaid = async (id: string, amount: number) => {
    await updateDoc(doc(db, "fees", id), {
      paid: amount,
      due: 0,
      status: "Paid",
      lastPaidOn: new Date().toISOString().slice(0, 10),
    });
  };

  return (
    <div>
      <h2 style={{ color: "#ffb3b3" }}>Fees Management</h2>

      {list.map(f => (
        <div
          key={f.id}
          style={{
            background: "rgba(255,255,255,0.05)",
            padding: 16,
            borderRadius: 14,
            marginBottom: 12,
            color: "#fff",
          }}
        >
          <strong>{f.name}</strong> ({f.studentId})
          <p>Total: ₹{f.amount}</p>
          <p>Paid: ₹{f.paid}</p>
          <p>Due: ₹{f.due}</p>
          <p>Status: {f.status}</p>

          {f.status !== "Paid" && (
            <button
              onClick={() => markPaid(f.id, f.amount)}
              style={{
                marginTop: 10,
                padding: "8px 14px",
                borderRadius: 10,
                border: "none",
                background: "#760000",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              Mark Fully Paid
            </button>
          )}
        </div>
      ))}
    </div>
  );
}