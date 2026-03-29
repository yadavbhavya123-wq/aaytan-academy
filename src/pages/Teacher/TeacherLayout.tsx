import DashboardLayout from "../../layouts/DashboardLayout";
import type { User } from "../../types";

export default function TeacherLayout({ user }: { user: User }) {
  return (
    <DashboardLayout
      user={user}
      menu={[
        { label: "Dashboard", path: "/teacher", icon: "🏠" },
        { label: "Timetable", path: "/teacher/timetable", icon: "📅" },
        { label: "Assignments", path: "/teacher/assignments", icon: "📝" },
        { label: "Notifications", path: "/teacher/notifications", icon: "🔔" },
        { label: "Attendance", path: "/teacher/attendance", icon: "📋" },
      ]}
    />
  );
}