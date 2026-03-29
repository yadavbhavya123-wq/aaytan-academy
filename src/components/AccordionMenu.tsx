// src/components/AccordionMenu.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface Props {
  role: "superadmin" | "centraladmin" | "teacher" | "student";
}

export default function AccordionMenu({ role }: Props) {
  const navigate = useNavigate();
  const [open, setOpen] = useState<string | null>(null);

  // Menu items by role
  const menus: Record<string, any[]> = {
    superadmin: [
      { title: "Central Admins", path: "/admin/central" },
      { title: "Teachers", path: "/admin/teachers" },
      { title: "Students", path: "/admin/students" },
      { title: "Payments", path: "/admin/payments" },
    ],
    centraladmin: [
      { title: "Teachers", path: "/admin/teachers" },
      { title: "Students", path: "/admin/students" },
      { title: "Timetable Upload", path: "/admin/timetable" },
      { title: "Send Notification", path: "/admin/notification" },
    ],
    teacher: [
      { title: "My Classes", path: "/teacher/classes" },
      { title: "Attendance", path: "/teacher/attendance" },
      { title: "Upload Material", path: "/teacher/material" },
    ],
    student: [
      { title: "My Courses", path: "/student/courses" },
      { title: "Timetable", path: "/student/timetable" },
      { title: "Fees", path: "/student/fees" },
      { title: "Study Material", path: "/student/material" },
      { title: "Notifications", path: "/student/notification" },
    ],
  };

  return (
    <div style={sidebarStyle}>
      <h2 style={{ color: "#ffb3b3", marginBottom: 20 }}>Dashboard</h2>
      {menus[role].map(item => (
        <button
          key={item.title}
          onClick={() => navigate(item.path)}
          style={buttonStyle}
        >
          {item.title}
        </button>
      ))}
    </div>
  );
}

// --- Styles ---
const sidebarStyle: React.CSSProperties = {
  width: 260,
  padding: 20,
  background: "#1a0a0a",
  display: "flex",
  flexDirection: "column",
  gap: 12,
  borderRight: "2px solid #760000",
  minHeight: "100vh",
};

const buttonStyle: React.CSSProperties = {
  padding: 14,
  borderRadius: 12,
  border: "none",
  background: "#760000",
  color: "#fff",
  fontWeight: "bold",
  cursor: "pointer",
  textAlign: "left",
  transition: "0.2s",
};