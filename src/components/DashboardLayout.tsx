// src/components/DashboardLayout.tsx
import { useEffect, useState, ReactNode } from "react";
import { getAuth, updatePassword, signOut } from "firebase/auth";
import { useNavigate, useLocation, Outlet } from "react-router-dom";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "../services/firebase";
// import type { User } from "../types";
import NotificationPopup from "./NotificationPopup";

interface MenuItem {
  label: string;
  path: string;
  icon?: string;
}

interface Props {
  user: any;
  menu: MenuItem[];
  children?: ReactNode; // ✅ allows pages to render inside layout
}

export default function DashboardLayout({ user, menu, children }: Props) {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [showLogout, setShowLogout] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");
  const isDark = theme === "dark";
  const [newPassword, setNewPassword] = useState("");
  const [notifEnabled, setNotifEnabled] = useState(
    localStorage.getItem("notif") !== "false"
  );

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  // UNIVERSAL USER ID (works for manually created users or auth users)
  const userId = (user as any).uid || (user as any).id || null;

  const logoUrl =
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJ00_m3gFvtO_KQTCrhltVPTrXV7okT38S6g&s";
  const profileImg =
    "https://cdn-icons-png.flaticon.com/512/149/149071.png";

  /* ===== UNREAD COUNT ===== */
  useEffect(() => {
    if (!userId) return;

    const q = query(
      collection(db, "notifications"),
      where("targetUserId", "in", [null, userId])
    );

    const unsub = onSnapshot(q, snap => setUnreadCount(snap.size));
    return () => unsub();
  }, [userId]);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  /* ===== LOGOUT ===== */
  const logout = async () => {
    try {
      await signOut(getAuth()); // sign out from Firebase
      localStorage.removeItem("aaytan_user"); // clear local storage
      navigate("/", { replace: true }); // redirect to home/login
    } catch (error) {
      console.error("Logout failed:", error);
      alert("Failed to logout. Try again!");
    }
  };

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  const changePassword = async () => {
    try {
      const auth = getAuth();
      if (!auth.currentUser) return alert("No user logged in");
      await updatePassword(auth.currentUser, newPassword);
      alert("Password updated!");
      setNewPassword("");
    } catch (e: any) {
      alert(e.message);
    }
  };

  const toggleNotif = () => {
    const val = !notifEnabled;
    setNotifEnabled(val);
    localStorage.setItem("notif", String(val));
  };

  return (
    <div
      style={{
        ...layout,
        background: isDark ? "#0a0a0a" : "#f5f5f5",
        color: isDark ? "#fff" : "#000",
      }}
    >
      {isMobile && !collapsed && (
        <div
          onClick={() => setCollapsed(true)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            zIndex: 999,
          }}
        />
      )}
      {/* ===== SIDEBAR ===== */}
      <aside
        style={{
          ...sidebar,
          background: isDark
            ? "rgba(18,0,0,0.7)"
            : "rgba(255,255,255,0.8)",
          color: isDark ? "#fff" : "#000",
          width: collapsed ? 80 : 260,
          position: isMobile ? "fixed" : "relative",
          left: isMobile ? (collapsed ? "-260px" : "0") : "0",
          top: 0,
          height: "100vh",
          zIndex: 1000,
          transition: "all 0.3s",
        }}
      >
        <div style={header}>
          {!collapsed && (
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <img src={logoUrl} style={{ width: 40 }} />
              <span style={logoText}>AAYTAN</span>
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            style={{ ...toggleBtn, zIndex: 1100 }}
          >
            ☰
          </button>
        </div>

        {/* MENU */}
        <div style={{ flex: 1 }}>
          {menu.map(item => {
            const active = location.pathname === item.path;
            return (
              <div
                key={item.path}
                onClick={() => navigate(item.path)}
                style={{
                  ...menuItem,
                  color: isDark ? "#fff" : "#111",
                  borderLeft: active ? "4px solid #ff4d4d" : "4px solid transparent",
                  background: active
                    ? isDark
                      ? "linear-gradient(90deg,#760000,#ff4d4d)"
                      : "#ffffff"
                    : isDark
                    ? "rgba(118,0,0,0.25)"
                    : "#eaeaea",
                  boxShadow: active
                    ? isDark
                      ? "0 0 10px rgba(255,77,77,0.6)"
                      : "0 0 8px rgba(0,0,0,0.15)"
                    : "none",
                  transform: active ? "scale(1.03)" : "scale(1)",
                  justifyContent: collapsed ? "center" : "flex-start",
                }}
                onMouseEnter={(e) => {
                  if (!active) {
                    e.currentTarget.style.background = isDark
                      ? "rgba(255,77,77,0.15)"
                      : "#dcdcdc";
                    e.currentTarget.style.transform = "scale(1.03)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!active) {
                    e.currentTarget.style.background = isDark
                      ? "rgba(118,0,0,0.25)"
                      : "#eaeaea";
                    e.currentTarget.style.transform = "scale(1)";
                  }
                }}
              >
                {item.icon && <span>{item.icon}</span>}
                {!collapsed && <span>{item.label}</span>}
              </div>
            );
          })}
        </div>

        {/* USER INFO */}
        {!collapsed && (
          <div style={userInfo}>
            <strong>{user.name}</strong>
            <span style={{ fontSize: 12, opacity: 0.7 }}>
              {user.role?.toUpperCase()}
            </span>
          </div>
        )}

        {/* PROFILE DROPDOWN */}
        <div style={{ position: "relative" }}>
          <div
            style={{
              ...logoutBtn,
              display: "flex",
              justifyContent: collapsed ? "center" : "space-between",
              alignItems: "center",
              gap: 10,
            }}
            onClick={() => setShowLogout((p) => !p)}
          >
            {!collapsed ? (
              <>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <img
                    src={profileImg}
                    style={{ width: 28, height: 28, borderRadius: "50%" }}
                  />
                  <span>{user?.name}</span>
                </div>
                <span>▾</span>
              </>
            ) : (
              <img
                src={profileImg}
                style={{ width: 28, height: 28, borderRadius: "50%" }}
              />
            )}
          </div>

          {showLogout && (
            <div
              style={{
                position: "absolute",
                bottom: collapsed ? 60 : 70,
                left: 0,
                right: 0,
                background: "#1a0000",
                borderRadius: 10,
                padding: 10,
                boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
                animation: "fadeIn 0.2s ease-in-out",
              }}
            >
              <div
                style={{
                  padding: 10,
                  borderRadius: 8,
                  cursor: "pointer",
                  color: "#fff",
                  transition: "0.2s",
                }}
                onClick={() => {
                  setShowLogout(false);
                  setShowSettings(true);
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                }}
              >
                ⚙️ Settings
              </div>

              <div
                style={{
                  padding: 10,
                  borderRadius: 8,
                  cursor: "pointer",
                  color: "#ff8080",
                  transition: "0.2s",
                }}
                onClick={logout}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                }}
              >
                🚪 Logout
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* ===== MAIN CONTENT ===== */}
      <main style={content}>
        <div style={{ position: "relative" }}>
          <NotificationPopup user={user} unreadCount={unreadCount} />
          {unreadCount > 0 && (
            <div
              style={{
                position: "absolute",
                top: 5,
                right: 5,
                background: "red",
                color: "#fff",
                borderRadius: "50%",
                width: 18,
                height: 18,
                fontSize: 10,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "bold",
              }}
            >
              {unreadCount}
            </div>
          )}
        </div>
        <div
          style={{
            background: isDark ? "#120000" : "#ffffff",
            padding: 20,
            borderRadius: 16,
            boxShadow: isDark
              ? "0 0 15px rgba(255,0,0,0.15)"
              : "0 4px 12px rgba(0,0,0,0.1)",
            minHeight: "80vh",
          }}
        >
          {children}
        </div>
      </main>
    {/* Settings Modal */}
    {showSettings && (
      <div style={modalOverlay}>
        <div style={modal}>
          <h3>⚙️ Settings</h3>

          <div style={{ marginTop: 20 }}>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Role:</strong> {user.role}</p>
          </div>

          <div style={{ marginTop: 20 }}>
            <button style={settingBtn} onClick={toggleTheme}>
              🌙 Theme: {theme.toUpperCase()}
            </button>

            <div style={{ marginBottom: 10 }}>
              <input
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                style={{
                  width: "100%",
                  padding: 10,
                  borderRadius: 8,
                  border: "none",
                  marginBottom: 6,
                }}
              />
              <button style={settingBtn} onClick={changePassword}>
                🔐 Change Password
              </button>
            </div>

            <button style={settingBtn} onClick={toggleNotif}>
              🔔 Notifications: {notifEnabled ? "ON" : "OFF"}
            </button>
          </div>

          <div style={{ marginTop: 20 }}>
            <button style={cancelBtn} onClick={() => setShowSettings(false)}>
              Close
            </button>
          </div>
        </div>
      </div>
    )}
    </div>
  );
}

/* ================= STYLES ================= */
const layout: React.CSSProperties = {
  display: "flex",
  minHeight: "100vh",
  background: "#0a0a0a",
};
const sidebar: React.CSSProperties = {
  background: "rgba(18,0,0,0.7)",
  backdropFilter: "blur(10px)",
  borderRight: "1px solid rgba(255,255,255,0.1)",
  padding: 16,
  display: "flex",
  flexDirection: "column",
  transition: "width 0.25s",
};
const header: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 30,
};
const logoText: React.CSSProperties = { color: "#ffb3b3", fontSize: "1.6rem" };
const toggleBtn: React.CSSProperties = {
  background: "rgba(118,0,0,0.6)",
  border: "none",
  color: "#fff",
  padding: "6px 10px",
  borderRadius: 8,
  cursor: "pointer",
};
const menuItem: React.CSSProperties = {
  padding: "14px 16px",
  marginBottom: 12,
  borderRadius: 14,
  color: "#fff",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  gap: 12,
  transition: "all 0.2s ease",
};
const userInfo: React.CSSProperties = {
  borderTop: "1px solid rgba(255,255,255,0.1)",
  paddingTop: 15,
  marginBottom: 15,
  color: "#fff",
};
const logoutBtn: React.CSSProperties = {
  padding: "14px 16px",
  borderRadius: 14,
  background: "rgba(255,80,80,0.15)",
  color: "#ff8080",
  cursor: "pointer",
  textAlign: "center",
};
const content: React.CSSProperties = {
  flex: 1,
  padding: window.innerWidth < 768 ? 15 : 30,
};
const modalOverlay: React.CSSProperties = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.6)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};
const modal: React.CSSProperties = {
  background: "#1a0000",
  padding: 30,
  borderRadius: 18,
  color: "#fff",
  width: 320,
};
const settingBtn: React.CSSProperties = {
  width: "100%",
  padding: 12,
  marginBottom: 10,
  borderRadius: 10,
  background: "rgba(255,255,255,0.08)",
  color: "#fff",
  border: "none",
  cursor: "pointer",
  textAlign: "left",
};
const cancelBtn: React.CSSProperties = {
  flex: 1,
  padding: 12,
  borderRadius: 10,
  background: "#333",
  color: "#fff",
  border: "none",
  cursor: "pointer",
};
const confirmBtn: React.CSSProperties = {
  flex: 1,
  padding: 12,
  borderRadius: 10,
  background: "#760000",
  color: "#fff",
  border: "none",
  cursor: "pointer",
};

const style = document.createElement("style");
style.innerHTML = `
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(5px); }
  to { opacity: 1; transform: translateY(0); }
}
`;
document.head.appendChild(style);