// src/pages/super-admin/SuperAdminTeacherAssignments.tsx
import { useEffect, useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "../../services/firebase";
import { User } from "../../types";

interface Props { user: User; }

interface Assignment {
  id: string;
  title: string;
  standard: string;
  board: string;
  teacherName: string;
  dueDate: any;
  createdAt: any;
}

export default function SuperAdminTeacherAssignments({ user }: Props) {
  const [assignments, setAssignments] = useState<Assignment[]>([]);

  useEffect(() => {
    const q = query(collection(db, "assignments"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, snap => {
      const list: Assignment[] = [];
      snap.forEach(doc => list.push({ id: doc.id, ...doc.data() } as Assignment));
      setAssignments(list);
    });
    return () => unsub();
  }, []);

  return (
    <DashboardLayout
      user={user}
      menu={[
        { label: "Dashboard", path: "/super-admin", icon: "🏠" },
        { label: "Teacher Assignments", path: "/super-admin/teacher-assignments", icon: "📝" },
        { label: "Teacher Logs", path: "/super-admin/teacher-logs", icon: "📘" },
      ]}
    >
      <div>
        <h2>📝 Teacher Assignments</h2>

        {assignments.length === 0 && <p>No assignments uploaded</p>}

        {assignments.map(a => (
          <div key={a.id} style={card}>
            <h4>{a.title}</h4>
            <p><b>Teacher:</b> {a.teacherName}</p>
            <p><b>Class:</b> {a.standard} ({a.board})</p>
            <p><b>Due:</b> {a.dueDate?.toDate?.().toLocaleDateString()}</p>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}

const card: React.CSSProperties = {
  background: "rgba(118,0,0,0.25)",
  padding: 18,
  borderRadius: 14,
  marginBottom: 15,
  color: "#fff",
};