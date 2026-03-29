import { useNavigate } from "react-router-dom";
import type { User } from "../../types";

export default function SuperAdminDashboard({ user }: { user: User }) {
  const navigate = useNavigate();

  const cards = [
    { title: "Teacher Assignments", route: "/super-admin/assignments", icon: "📝" },
    { title: "Teacher Logs", route: "/super-admin/logs", icon: "📊" },
  ];

  return (
    <div>
      <h2 style={{ color: "#fff", marginBottom: 20 }}>
        Super Admin Control
      </h2>

      <div style={{ display: "flex", gap: 20 }}>
        {cards.map((c) => (
          <div
            key={c.title}
            onClick={() => navigate(c.route)}
            style={{
              background: "#2d0033",
              color: "#fff",
              padding: 30,
              minWidth: 240,
              borderRadius: 14,
              cursor: "pointer",
              textAlign: "center",
              fontWeight: "bold",
            }}
          >
            <div style={{ fontSize: 28 }}>{c.icon}</div>
            {c.title}
          </div>
        ))}
      </div>
    </div>
  );
}