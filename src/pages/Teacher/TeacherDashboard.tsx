import { useNavigate } from "react-router-dom";
import type { User } from "../../types";

export default function TeacherDashboard({ user }: { user: User }) {
  const navigate = useNavigate();

  const cards = [
    { title: "Timetable", route: "/teacher/timetable", icon: "📅" },
    { title: "Assignments", route: "/teacher/assignments", icon: "📝" },
    { title: "Notifications", route: "/teacher/notifications", icon: "🔔" },
  ];

  return (
    <div>
      <h2 style={{ color: "#fff", marginBottom: 20 }}>
        Welcome {user.name}
      </h2>

      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
        {cards.map((c) => (
          <div
            key={c.title}
            onClick={() => navigate(c.route)}
            style={{
              background: "#0a3d62",
              color: "#fff",
              padding: 30,
              minWidth: 220,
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