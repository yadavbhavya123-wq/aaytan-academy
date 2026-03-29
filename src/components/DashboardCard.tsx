import React from "react";

interface Props {
  title: string;
  onClick?: () => void;
}

export default function DashboardCard({ title, onClick }: Props) {
  return (
    <div
      onClick={onClick}
      style={{
        background: "linear-gradient(145deg, #2a0f0f, #1a0707)",
        padding: 24,
        borderRadius: 18,
        minWidth: 220,
        textAlign: "center",
        cursor: "pointer",
        fontWeight: 600,
        fontSize: 18,
        color: "#fff",
        boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
        transition: "all 0.25s ease",
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.transform = "translateY(-6px)")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.transform = "translateY(0)")
      }
    >
      {title}
    </div>
  );
}