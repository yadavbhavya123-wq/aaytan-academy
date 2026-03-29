import React from "react";

export default function StudentCourses() {
  return (
    <div style={page}>
      <h2 style={title}>📘 Courses</h2>

      <div style={card}>
        Your enrolled courses will appear here.
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const page: React.CSSProperties = {
  color: "#fff",
};

const title: React.CSSProperties = {
  marginBottom: 20,
};

const card: React.CSSProperties = {
  background: "rgba(118,0,0,0.25)",
  padding: 20,
  borderRadius: 14,
};