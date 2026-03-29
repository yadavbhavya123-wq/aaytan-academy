export default function PageWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #120000, #0a0a0a)",
        color: "white",
        padding: 30,
        fontFamily: "Poppins, sans-serif",
      }}
    >
      {children}
    </div>
  );
}