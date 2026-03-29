import { Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { db } from "./services/firebase";
import type { User } from "./types";

// Layouts
import CentralAdminLayout from "./pages/CentralAdmin/CentralAdminLayout";
import StudentLayout from "./pages/student/StudentLayout";
import TeacherLayout from "./pages/Teacher/TeacherLayout";

// Central Admin Pages
import CentralAdminDashboard from "./pages/CentralAdmin/CentralAdminDashboard";
import CentralAdminAddUser from "./pages/CentralAdmin/CentralAdminAddUser";
import CentralAdminApplications from "./pages/CentralAdmin/CentralAdminApplications";
import CentralAdminPapers from "./pages/CentralAdmin/CentralAdminPapers";
import CentralAdminTeachingLogs from "./pages/CentralAdmin/CentralAdminTeachingLogs";
import CentralAdminTimetable from "./pages/CentralAdmin/CentralAdminTimetable";

// Student Pages
import StudentDashboard from "./pages/student/StudentDashboard";
import StudentCourses from "./pages/student/StudentCourses";
import StudentFees from "./pages/student/StudentFees";
import StudentApplications from "./pages/student/StudentApplications";
import StudentMaterial from "./pages/student/StudentMaterial";
import StudentTeacherLogs from "./pages/student/StudentTeacherLogs";
import StudentTimetable from "./pages/student/StudentTimetable";

// Teacher Pages
import TeacherDashboard from "./pages/Teacher/TeacherDashboard";
import TeacherAssignments from "./pages/Teacher/TeacherAssignments";
import TeacherTimetable from "./pages/Teacher/TeacherTimetable";
import TeacherNotifications from "./pages/Teacher/TeacherNotifications";
import TeacherAttendance from "./pages/Teacher/TeacherAttendance";

// Super Admin
import SuperAdminTeacherLogs from "./pages/SuperAdmin/SuperAdminTeacherLogs";
import SuperAdminTeacherAssignments from "./pages/SuperAdmin/SuperAdminTeacherAssignments";

// Login
import LoginPage from "./components/LoginPage";

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const auth = getAuth();

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const ref = doc(db, "users", firebaseUser.uid);
          const snap = await getDoc(ref);

          console.log("UID:", firebaseUser.uid);
          console.log("Firestore data:", snap.data());

          if (snap.exists()) {
            const data = snap.data();

            setUser({
              id: firebaseUser.uid,
              name: data.name || firebaseUser.email || "User",
              role: data.role || "student",
              board: data.board || "",
              standard: data.standard || "",
              active: data.active ?? true,
            });
          } else {
            console.log("❌ No Firestore user found");

            setUser({
              id: firebaseUser.uid,
              name: firebaseUser.email || "User",
              role: "centralAdmin",
            } as User);
          }
        } catch (err) {
          console.error("ERROR:", err);
          setUser(null);
        }
      } else {
        setUser(null);
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return <p style={{ textAlign: "center", marginTop: 50 }}>Loading...</p>;
  }

  return (
    <Routes>
      {!user ? (
        <Route path="*" element={<LoginPage />} />
      ) : (
        <>
          {/* Redirect */}
          <Route
            path="/"
            element={
              <Navigate
                to={
                  user.role === "student"
                    ? "/student"
                    : user.role === "centralAdmin"
                    ? "/central-admin"
                    : user.role === "teacher"
                    ? "/teacher"
                    : "/super-admin/teacher-logs"
                }
                replace
              />
            }
          />

          {/* Central Admin */}
          <Route path="/central-admin" element={<CentralAdminLayout user={user} />}>
            <Route index element={<CentralAdminDashboard user={user} />} />
            <Route path="add-user" element={<CentralAdminAddUser />} />
            <Route path="applications" element={<CentralAdminApplications />} />
            <Route path="papers" element={<CentralAdminPapers />} />
            <Route path="teaching-logs" element={<CentralAdminTeachingLogs />} />
            <Route path="timetable" element={<CentralAdminTimetable />} />
          </Route>

          {/* Student */}
          <Route path="/student" element={<StudentLayout />}>
            <Route index element={<StudentDashboard />} />
            <Route path="courses" element={<StudentCourses />} />
            <Route path="fees" element={<StudentFees />} />
            <Route path="applications" element={<StudentApplications />} />
            <Route path="notifications" element={<StudentMaterial />} />
            <Route path="teacher-logs" element={<StudentTeacherLogs />} />
            <Route path="timetable" element={<StudentTimetable />} />
          </Route>

          {/* Teacher */}
          <Route path="/teacher" element={<TeacherLayout user={user} />}>
            <Route index element={<TeacherDashboard user={user} />} />
            <Route path="assignments" element={<TeacherAssignments user={user} />} />
            <Route path="timetable" element={<TeacherTimetable user={user} />} />
            <Route path="notifications" element={<TeacherNotifications user={user} />} />
            <Route path="attendance" element={<TeacherAttendance />} />
          </Route>

          {/* Super Admin */}
          <Route path="/super-admin/teacher-logs" element={<SuperAdminTeacherLogs />} />
          <Route path="/super-admin/teacher-assignments" element={<SuperAdminTeacherAssignments />} />

          {/* Fallback */}
          <Route
            path="*"
            element={
              <Navigate
                to={
                  user.role === "student"
                    ? "/student"
                    : user.role === "centralAdmin"
                    ? "/central-admin"
                    : user.role === "teacher"
                    ? "/teacher"
                    : "/super-admin/teacher-logs"
                }
                replace
              />
            }
          />
        </>
      )}
    </Routes>
  );
}