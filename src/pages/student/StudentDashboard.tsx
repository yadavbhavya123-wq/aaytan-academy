import { useEffect, useState } from "react";
import { auth, db } from "../../services/firebase";
import { doc, getDoc } from "firebase/firestore";

export default function StudentDashboard() {
  const [name, setName] = useState("Student");
  const [standard, setStandard] = useState("");
  const [board, setBoard] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      const currentUser = auth.currentUser;
      if (!currentUser) return;

      const snap = await getDoc(doc(db, "users", currentUser.uid));

      if (snap.exists()) {
        const data = snap.data();
        setName(data.name || "Student");
        setStandard(data.standard || "");
        setBoard(data.board || "");
      }
    };

    fetchUser();
  }, []);

  return (
    <div style={{ color: "#fff" }}>
      <h2 style={{ color: "#ffb3b3", marginBottom: 10 }}>
        Welcome, {name} 👋
      </h2>

      <p>Standard: {standard}</p>
      <p>Board: {board}</p>

      <div style={card}>
        🚀 This is your dashboard. More features coming soon.
      </div>
    </div>
  );
}

const card: React.CSSProperties = {
  marginTop: 20,
  padding: 20,
  borderRadius: 14,
  background: "rgba(255,255,255,0.06)",
};