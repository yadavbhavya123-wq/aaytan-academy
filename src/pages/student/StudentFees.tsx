import { useEffect, useState } from "react";
import { db, auth } from "../../services/firebase";
import { collection, onSnapshot } from "firebase/firestore";
import type { Fee } from "../../types";

export default function StudentFees() {
  const [fee, setFee] = useState<Fee | null>(null);

  useEffect(() => {
    const currentUser = auth.currentUser;
    if (!currentUser) return;

    const unsub = onSnapshot(collection(db, "fees"), (snap) => {
      const data: Fee[] = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<Fee, "id">),
      }));

      const myFee = data.find((f) => f.studentId === currentUser.uid);
      if (myFee) setFee(myFee);
    });

    return () => unsub();
  }, []);

  if (!fee) {
    return <p style={{ color: "#fff" }}>No fee record found</p>;
  }

  return (
    <div style={{ maxWidth: 600, color: "#fff" }}>
      <h2 style={{ color: "#ffb3b3" }}>My Fees</h2>

      <Card label="Total Fees" value={`₹${fee.amount}`} />
      <Card label="Paid" value={`₹${fee.paid}`} />
      <Card label="Due" value={`₹${fee.due}`} />
      <Card label="Status" value={fee.status} />

      {fee.lastPaidOn && (
        <p style={{ color: "#aaa", marginTop: 10 }}>
          Last Paid On: {fee.lastPaidOn}
        </p>
      )}
    </div>
  );
}

function Card({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.05)",
        padding: 16,
        borderRadius: 14,
        marginBottom: 12,
        color: "#fff",
      }}
    >
      <strong>{label}</strong>
      <div style={{ fontSize: 18 }}>{value}</div>
    </div>
  );
}