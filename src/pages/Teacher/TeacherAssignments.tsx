import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../../services/firebase";
import { User } from "../../types";

export default function TeacherAssignments({ user }: { user: User }) {
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [standard, setStandard] = useState("");
  const [board, setBoard] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [status, setStatus] = useState("");

  const createAssignment = async () => {
    if (!title || !standard || !board || !dueDate) {
      setStatus("❌ Fill all fields");
      return;
    }

    try {
      await addDoc(collection(db, "assignments"), {
        title,
        notes,
        standard,
        board,
        dueDate,
        teacherId: user.id,
        teacherName: user.name,
        createdAt: serverTimestamp(),
      });

      setTitle("");
      setNotes("");
      setStandard("");
      setBoard("");
      setDueDate("");
      setStatus("✅ Assignment created");
    } catch (e) {
      console.error(e);
      setStatus("❌ Failed to create assignment");
    }
  };

  return (
    <div>
      <h2>📘 Create Assignment</h2>

      <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
      <input placeholder="Standard (eg. 8)" value={standard} onChange={e => setStandard(e.target.value)} />
      <input placeholder="Board (CBSE)" value={board} onChange={e => setBoard(e.target.value)} />
      <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} />
      <textarea placeholder="Notes" value={notes} onChange={e => setNotes(e.target.value)} />

      <button onClick={createAssignment}>Create</button>
      {status && <p>{status}</p>}
    </div>
  );
}