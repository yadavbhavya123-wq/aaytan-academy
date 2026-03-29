import React, { useState, useEffect } from "react";
import { db } from "./services/firebase";
import { doc, getDoc, collection, onSnapshot } from "firebase/firestore";

// ✅ FIX: default import
import Layout from "./components/Layout";

// ✅ FIX: named imports
import {
  SuperAdminView,
  CentralAdminView,
  TeacherView,
  StudentView,
  ParentView,
} from "./components/Dashboards";

export enum UserRole {
  SUPER_ADMIN = "superAdmin",
  CENTRAL_ADMIN = "centralAdmin",
  TEACHER = "teacher",
  STUDENT = "student",
  PARENT = "parent",
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  standard?: string;
  centerId?: string;
  email?: string;
}

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [enrollment, setEnrollment] = useState("");
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>("Dashboard");
  const [broadcastMessages, setBroadcastMessages] = useState<string[]>([]);

  // 🔔 Broadcast
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "Broadcast"), (snapshot) => {
      const messages: string[] = snapshot.docs.map(
        (doc) => doc.data().message || ""
      );
      setBroadcastMessages(messages);
    });

    return () => unsubscribe();
  }, []);

  // 🔐 Login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      const docRef = doc(db, "Users", enrollment.trim());
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) {
        setError("Enrollment not found");
        return;
      }

      const data = docSnap.data();

      if ((data.name || "").toLowerCase() !== fullName.toLowerCase()) {
        setError("Name mismatch");
        return;
      }

      if (!data.active) {
        setError("Access suspended");
        return;
      }

      const roleMap: Record<string, UserRole> = {
        superadmin: UserRole.SUPER_ADMIN,
        super_admin: UserRole.SUPER_ADMIN,
        centraladmin: UserRole.CENTRAL_ADMIN,
        central_admin: UserRole.CENTRAL_ADMIN,
        teacher: UserRole.TEACHER,
        student: UserRole.STUDENT,
        parent: UserRole.PARENT,
      };

      setUser({
        id: enrollment.trim(),
        name: data.name,
        role:
          roleMap[(data.role || "").toLowerCase()] || UserRole.STUDENT,
        standard: data.standard,
        centerId: data.centerId,
        email: data.email,
      });

      setActiveTab("Dashboard");
    } catch (err: any) {
      setError(err.message || "Login failed");
    }
  };

  // 🧠 Dashboard switch
  const renderDashboard = () => {
    if (!user) return null;

    switch (user.role) {
      case UserRole.SUPER_ADMIN:
        return (
          <SuperAdminView currentUser={user} activeTab={activeTab} />
        );
      case UserRole.CENTRAL_ADMIN:
        return (
          <CentralAdminView currentUser={user} activeTab={activeTab} />
        );
      case UserRole.TEACHER:
        return <TeacherView currentUser={user} activeTab={activeTab} />;
      case UserRole.STUDENT:
        return <StudentView currentUser={user} activeTab={activeTab} />;
      case UserRole.PARENT:
        return <ParentView currentUser={user} activeTab={activeTab} />;
      default:
        return null;
    }
  };

  // 🔓 Login UI
  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#8B0000] text-white px-4">
        <h1 className="text-5xl font-bold mb-2">Aaytan Academy</h1>
        <p className="text-sm mb-6 italic">
          Unreveal your true potential
        </p>

        <form
          onSubmit={handleLogin}
          className="bg-white/10 p-8 rounded-3xl w-full max-w-md space-y-4"
        >
          {error && (
            <p className="text-red-400 text-center">{error}</p>
          )}

          <input
            type="text"
            placeholder="Enrollment Number"
            value={enrollment}
            onChange={(e) =>
              setEnrollment(e.target.value.toUpperCase())
            }
            className="w-full p-4 rounded-xl text-black font-bold"
            required
          />

          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full p-4 rounded-xl text-black font-bold"
            required
          />

          <button className="w-full py-4 rounded-xl bg-white text-[#8B0000] font-bold">
            Enter Portal
          </button>
        </form>
      </div>
    );
  }

  const tickerText = broadcastMessages.join(" ✦ ");

  return (
    <Layout
      user={user}
      onLogout={() => setUser(null)}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
    >
      <div className="absolute top-0 w-full bg-black text-white py-1 overflow-hidden">
        <div>{tickerText}</div>
      </div>

      <div className="mt-6">{renderDashboard()}</div>
    </Layout>
  );
};

export default App;