import { useState, useEffect } from "react";
import { db } from "../../services/firebase";
import { collection, addDoc, onSnapshot } from "firebase/firestore";
import type { Attendance } from "../../types";

export default function TeacherAttendance() {
  const [studentName, setStudentName] = useState("");
  const [status, setStatus] = useState<"Present" | "Absent">("Present");
  const [records, setRecords] = useState<Attendance[]>([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "attendance"), (snap) => {
      const data = snap.docs.map((doc) => ({
        id: doc.id,
        ...(doc.data() as Omit<Attendance, "id">),
      }));
      setRecords(data);
    });

    return () => unsub();
  }, []);

  const markAttendance = async () => {
    if (!studentName) return alert("Enter student name");

    await addDoc(collection(db, "attendance"), {
      studentId: studentName.toLowerCase(),
      studentName,
      date: new Date().toLocaleDateString(),
      status,
    });

    setStudentName("");
  };

  return (
    <div style={{ color: "#fff" }}>
      <h2>Mark Attendance</h2>

      <input
        placeholder="Student Name"
        value={studentName}
        onChange={(e) => setStudentName(e.target.value)}
        style={{ padding: 10, marginRight: 10 }}
      />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value as any)}
        style={{ padding: 10, marginRight: 10 }}
      >
        <option value="Present">Present</option>
        <option value="Absent">Absent</option>
      </select>

      <button
        onClick={markAttendance}
        style={{
          padding: 10,
          background: "#0a3d62",
          color: "#fff",
          border: "none",
        }}
      >
        Save
      </button>

      <h3 style={{ marginTop: 30 }}>Records</h3>

      {records.map((r) => (
        <div
          key={r.id}
          style={{
            background: "#2a2a2a",
            padding: 10,
            marginTop: 8,
            borderRadius: 8,
          }}
        >
          {r.studentName} — {r.date} — {r.status}
        </div>
      ))}
    </div>
  );
}