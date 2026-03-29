import { Link, useLocation, Outlet } from "react-router-dom";
import type { User } from "../types";
import type { CSSProperties } from "react";

type MenuItem = {
  label: string;
  path: string;
  icon: string;
};

type Props = {
  user?: User;
  menu: MenuItem[];
};

export default function DashboardLayout({ user, menu }: Props) {
  const location = useLocation();

  return (
    <div style={container}>
      {/* SIDEBAR */}
      <div style={sidebar}>
        <h2 style={logo}>Aaytan Academy</h2>

        {menu.map((item) => {
          const active = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              style={{
                ...menuItem,
                ...(active ? activeItem : {}),
              }}
            >
              {item.icon} {item.label}
            </Link>
          );
        })}
      </div>

      {/* MAIN CONTENT */}
      <div style={main}>
        <div style={header}>
          Welcome, {user?.name || "User"}
        </div>

        <Outlet />
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const container: CSSProperties = {
  display: "flex",
  minHeight: "100vh",
  width: "100%",
};

const sidebar: CSSProperties = {
  width: 240,
  background: "transparent",
  color: "#fff",
  padding: 20,
};

const logo: CSSProperties = {
  marginBottom: 30,
};

const menuItem: CSSProperties = {
  display: "block",
  padding: "10px 15px",
  marginBottom: 10,
  borderRadius: 8,
  textDecoration: "none",
  color: "#fff",
};

const activeItem: CSSProperties = {
  background: "#760000",
};

const main: CSSProperties = {
  flex: 1,
  padding: 30,
  background: "transparent",
};

const header: CSSProperties = {
  marginBottom: 20,
  padding: 15,
  background: "#2a2a2a",
  borderRadius: 10,
  color: "#fff",
};