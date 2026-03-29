// src/pages/super-admin/SuperAdminTeacherLogs.tsx
import { useEffect, useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "../../services/firebase";
import { User } from "../../types";

interface Props { user: User; }

interface TeacherLog {
  id: string;
  teacherId: string;
  teacherName: string;
  standard: string;
  board: string;
  topic: string;
  homework?: string;
  date: any;
}

export default function SuperAdminTeacherLogs({ user }: Props) {
  const [logs, setLogs] = useState<TeacherLog[]>([]);
  const [filtered, setFiltered] = useState<TeacherLog[]>([]);
  const [teacher, setTeacher] = useState("");
  const [standard, setStandard] = useState("");
  const [board, setBoard] = useState("");

  useEffect(() => {
    const fetchLogs = async () => {
      const q = query(collection(db, "teacherLogs"), orderBy("date", "desc"));
      const snap = await getDocs(q);
      const list: TeacherLog[] = [];
      snap.forEach(doc => list.push({ id: doc.id, ...doc.data() } as TeacherLog));
      setLogs(list);
      setFiltered(list);
    };
    fetchLogs();
  }, []);

  useEffect(() => {
    let data = logs;
    if (teacher) data = data.filter(l => l.teacherName === teacher);
    if (standard) data = data.filter(l => l.standard === standard);
    if (board) data = data.filter(l => l.board === board);
    setFiltered(data);
  }, [teacher, standard, board, logs]);

  const teachers = [...new Set(logs.map(l => l.teacherName))];
  const standards = [...new Set(logs.map(l => l.standard))];
  const boards = [...new Set(logs.map(l => l.board))];

  return (
    <DashboardLayout
      user={user}
      menu={[
        { label: "Dashboard", path: "/super-admin", icon: "🏠" },
        { label: "Teacher Logs", path: "/super-admin/teacher-logs", icon: "📘" },
        { label: "Teacher Assignments", path: "/super-admin/teacher-assignments", icon: "📝" },
      ]}
    >
      <div>
        <h2 style={{ marginBottom: 20 }}>Teacher Teaching Logs</h2>

        <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
          <select value={teacher} onChange={e => setTeacher(e.target.value)}>
            <option value="">All Teachers</option>
            {teachers.map(t => <option key={t}>{t}</option>)}
          </select>

          <select value={standard} onChange={e => setStandard(e.target.value)}>
            <option value="">All Standards</option>
            {standards.map(s => <option key={s}>{s}</option>)}
          </select>

          <select value={board} onChange={e => setBoard(e.target.value)}>
            <option value="">All Boards</option>
            {boards.map(b => <option key={b}>{b}</option>)}
          </select>
        </div>

        {filtered.length === 0 && <p>No logs found</p>}

        {filtered.map(log => (
          <div key={log.id} style={cardStyle}>
            <b>{log.teacherName}</b> | Std {log.standard} | {log.board}
            <p><b>Topic:</b> {log.topic}</p>
            {log.homework && <p><b>Homework:</b> {log.homework}</p>}
            <small>{log.date?.toDate?.().toDateString()}</small>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}

const cardStyle: React.CSSProperties = {
  background: "rgba(118,0,0,0.25)",
  padding: 15,
  borderRadius: 12,
  marginBottom: 15,
  color: "#fff",
};