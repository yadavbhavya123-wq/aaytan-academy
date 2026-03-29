import React from "react";
import { User } from "../../types";
interface Props {
  user: User;
  children: React.ReactNode;
}

export default function DashboardLayout({ user, children }: Props) {
  return (
    <div style={containerStyle}>
      <div style={sidebarStyle}>
        <h3>{user.name}</h3>
        <p>{user.role}</p>
      </div>

      <div style={contentStyle}>
        {children}
      </div>
    </div>
  );
}

// ===== SIMPLE STYLES =====

const containerStyle: React.CSSProperties = {
  display: "flex",
  minHeight: "100vh",
  background: "linear-gradient(135deg,#120000,#0a0a0a)",
  color: "white",
};

const sidebarStyle: React.CSSProperties = {
  width: "220px",
  padding: "20px",
  background: "rgba(255,255,255,0.05)",
  borderRight: "1px solid rgba(255,255,255,0.1)",
};

const contentStyle: React.CSSProperties = {
  flex: 1,
  padding: "30px",
};