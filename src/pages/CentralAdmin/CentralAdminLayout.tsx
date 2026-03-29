import DashboardLayout from "../../components/DashboardLayout";
import { Outlet } from "react-router-dom";
import type { User } from "../../types";

interface Props {
  user?: User;
}

export default function CentralAdminLayout({ user }: Props) {
  return (
    <DashboardLayout
      user={user}
      menu={[
        { label: "Dashboard", path: "/central-admin", icon: "🏠" },
        { label: "Timetable", path: "/central-admin/timetable", icon: "📅" },
        { label: "Applications", path: "/central-admin/applications", icon: "📄" },
        { label: "Notifications", path: "/central-admin/notifications", icon: "🔔" },
        { label: "Papers", path: "/central-admin/papers", icon: "📚" },
        { label: "Add User", path: "/central-admin/add-user", icon: "➕" },
      ]}
    >
      <Outlet />
    </DashboardLayout>
  );
}