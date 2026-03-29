import { User } from "../types";

interface Props {
  user: User;
}

export default function Profile({ user }: Props) {
  return (
    <div style={container}>
        <h2 style={title}>My Profile</h2>

        <div style={card}>
          <ProfileRow label="Name" value={user.name} />
          <ProfileRow label="Role" value={user.role} />
          {user.standard && (
            <ProfileRow label="Standard" value={user.standard} />
          )}
          {user.batch && <ProfileRow label="Batch" value={user.batch} />}
        </div>
      </div>
  );
}

function ProfileRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={row}>
      <span style={labelStyle}>{label}</span>
      <span style={valueStyle}>{value}</span>
    </div>
  );
}

/* ================= STYLES ================= */

const container: React.CSSProperties = {
  maxWidth: 520,
  margin: "auto",
  paddingTop: 30,
};

const title: React.CSSProperties = {
  color: "#ffb3b3",
  textAlign: "center",
  marginBottom: 30,
};

const card: React.CSSProperties = {
  background: "rgba(118,0,0,0.3)",
  borderRadius: 20,
  padding: 30,
  color: "#fff",
};

const row: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  padding: "12px 0",
  borderBottom: "1px solid rgba(255,255,255,0.1)",
};

const labelStyle: React.CSSProperties = {
  opacity: 0.7,
};

const valueStyle: React.CSSProperties = {
  fontWeight: "bold",
};