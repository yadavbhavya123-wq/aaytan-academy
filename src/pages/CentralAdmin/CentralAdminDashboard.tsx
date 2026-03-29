import React from "react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar would be here, not touched */}
      <main
        style={{
          flex: 1,
          padding: 20,
          // Removed extra top padding/margin
        }}
      >
        {children}
      </main>
    </div>
  );
}