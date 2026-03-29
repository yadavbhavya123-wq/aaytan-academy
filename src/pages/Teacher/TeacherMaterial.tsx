// src/pages/Teacher/TeacherMaterial.tsx
import { useState, useEffect } from "react";
import { db, storage } from "../../services/firebase";
import { collection, addDoc, Timestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { User } from "../../types";

interface Props { user: User; }

export default function TeacherMaterial({ user }: Props) {
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState("");
  const [materials, setMaterials] = useState<any[]>([]);

  useEffect(() => {
    // Fetch teacher uploaded materials
    const unsubscribe = collection(db, "materials");
    // Optional: you can use query to fetch teacherId only
  }, []);

  const handleUpload = async () => {
    if (!title || !file) {
      setStatus("❌ Please enter title and select a file");
      return;
    }

    try {
      const fileRef = ref(storage, `materials/${user.id}_${Date.now()}_${file.name}`);
      await uploadBytes(fileRef, file);
      const fileUrl = await getDownloadURL(fileRef);

      await addDoc(collection(db, "materials"), {
        teacherId: user.id,
        teacherName: user.name,
        title,
        notes,
        fileUrl,
        createdAt: Timestamp.now(),
      });

      setTitle("");
      setNotes("");
      setFile(null);
      setStatus("✅ Material uploaded successfully");
    } catch (err) {
      console.error(err);
      setStatus("❌ Upload failed");
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "auto", padding: 30, background: "rgba(255,255,255,0.05)", borderRadius: 20 }}>
      <h2 style={{ color: "#ffb3b3", textAlign: "center", marginBottom: 20 }}>Upload Material</h2>

        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={inputStyle}
        />
        <textarea
          placeholder="Notes (optional)"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          style={textareaStyle}
        />
        <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} style={inputStyle} />

        <button onClick={handleUpload} style={buttonStyle}>Upload</button>
        {status && <p style={{ marginTop: 15 }}>{status}</p>}
      </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%", padding: 12, marginBottom: 15, borderRadius: 12,
  border: "1px solid #760000", background: "rgba(0,0,0,0.4)", color: "#fff"
};
const textareaStyle: React.CSSProperties = {
  width: "100%", padding: 12, marginBottom: 15, borderRadius: 12,
  border: "1px solid #760000", background: "rgba(0,0,0,0.4)", color: "#fff", minHeight: 80
};
const buttonStyle: React.CSSProperties = {
  width: "100%", padding: 14, borderRadius: 14, background: "linear-gradient(90deg,#760000,#ffb3b3)",
  border: "none", fontWeight: "bold", cursor: "pointer"
};