import { Navigate, Outlet, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { auth, db } from "../../services/firebase";
import { doc, getDoc } from "firebase/firestore";
import DashboardLayout from "../../components/DashboardLayout";

export default function StudentLayout() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      const currentUser = auth.currentUser;

      if (!currentUser) {
        setLoading(false);
        return;
      }

      const ref = doc(db, "users", currentUser.uid);
      const snap = await getDoc(ref);

      if (snap.exists()) {
        setUser({ id: snap.id, ...snap.data() });
      }

      setLoading(false);
    };

    fetchUser();
  }, []);

  if (loading) {
    return <p style={{ color: "#fff" }}>Loading...</p>;
  }

  if (!user || user.role !== "student") {
    return <Navigate to="/" replace />;
  }

  return (
    <DashboardLayout
      user={user}
      menu={[
        { label: "Dashboard", path: "/student", icon: "🏠" },
        { label: "Courses", path: "/student/courses", icon: "📚" },
        { label: "Fees", path: "/student/fees", icon: "💰" },
        { label: "Applications", path: "/student/applications", icon: "📝" },
        { label: "Notifications", path: "/student/notifications", icon: "🔔" },
        { label: "Teacher Logs", path: "/student/teacher-logs", icon: "📘" },
        { label: "Timetable", path: "/student/timetable", icon: "📅" },
      ]}
    >
      <div style={{ background: "#111", padding: 20, borderRadius: 10, color: "#fff" }}>
        <Outlet />
      </div>
    </DashboardLayout>
  );
}