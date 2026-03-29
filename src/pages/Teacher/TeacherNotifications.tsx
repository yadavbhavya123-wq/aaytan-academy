import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../../services/firebase";
import { User } from "../../types";

export default function TeacherNotifications({ user }: { user: User }) {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [batch, setBatch] = useState("");
  const [status, setStatus] = useState("");

  const send = async () => {
    if (!title || !message) {
      setStatus("❌ Fill all fields");
      return;
    }

    await addDoc(collection(db, "notifications"), {
      title,
      message,
      type: "general",
      senderId: user.id,

      targetRole: "student",
      targetUserId: "",
      targetBatchId: batch || "",

      createdAt: serverTimestamp(),
    });

    setTitle("");
    setMessage("");
    setBatch("");
    setStatus("✅ Notification sent");
  };

  return (
    <div style={{ maxWidth: 520 }}>
      <h2 style={{ color: "#ffb3b3" }}>🔔 Teacher Notification</h2>

      <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} style={input}/>
      <textarea placeholder="Message" value={message} onChange={e=>setMessage(e.target.value)} style={input}/>
      <input placeholder="Target Batch (optional)" value={batch} onChange={e=>setBatch(e.target.value)} style={input}/>

      <button onClick={send} style={btn}>Send</button>
      {status && <p>{status}</p>}
    </div>
  );
}

const input: React.CSSProperties = {
  width: "100%",
  padding: 14,
  marginBottom: 14,
  borderRadius: 12,
};

const btn: React.CSSProperties = {
  width: "100%",
  padding: 16,
  borderRadius: 14,
  background: "linear-gradient(90deg,#760000,#ffb3b3)",
  border: "none",
  fontWeight: "bold",
};