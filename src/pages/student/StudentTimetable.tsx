import { useEffect, useState } from "react";
import { db, auth } from "../../services/firebase";
import { doc, getDoc } from "firebase/firestore";

export default function StudentTimetable() {
  const [timetable, setTimetable] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [now, setNow] = useState(new Date());

  const isCurrent = (start: string, end: string) => {
    if (!start || !end) return false;
    const now = new Date();
    return now >= new Date(start) && now <= new Date(end);
  };

  const loadTimetable = async () => {
    try {
      const currentUser = auth.currentUser;
      if (!currentUser) return;

      const userRef = doc(db, "users", currentUser.uid);
      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) return;

      const userData = userSnap.data();
      const userClass = userData.class;

      const ref = doc(db, "timetables", `class_${userClass}`);
      const snap = await getDoc(ref);

      if (snap.exists()) {
        const data = snap.data();

        if (isCurrent(data.startDate, data.endDate)) {
          setTimetable(data);
        } else {
          setTimetable({ expired: true, ...data });
        }
      }
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  useEffect(() => {
    loadTimetable();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
      loadTimetable();
    }, 60000); // refresh every 1 min

    return () => clearInterval(interval);
  }, []);

  const getGreeting = () => {
    const h = now.getHours();
    if (h < 12) return "Good Morning ☀️";
    if (h < 18) return "Good Afternoon 🌤";
    return "Good Evening 🌙";
  };

  if (loading) {
    return (
      <div style={container}>
        <p style={loadingText}>⏳ Loading timetable...</p>
      </div>
    );
  }

  if (!timetable) {
    return (
      <div style={container}>
        <p style={empty}>📭 No timetable uploaded yet</p>
      </div>
    );
  }

  return (
    <div style={container}>
      <div style={header}>
        <div>
          <h2 style={title}>📅 My Timetable</h2>
          <p style={greeting}>{getGreeting()}</p>
        </div>
        <button style={refreshBtn} onClick={loadTimetable}>🔄</button>
      </div>

      {timetable.startDate && timetable.endDate && (
        <div style={dateCard}>
          <p style={date}>
            {timetable.startDate} → {timetable.endDate}
          </p>
          {!timetable.expired && (
            <span style={activeBadge}>ACTIVE</span>
          )}
        </div>
      )}

      {timetable.expired && (
        <p style={expired}>⚠️ This timetable is expired</p>
      )}

      <div style={viewerWrapper}>
        <iframe
          src={timetable.link}
          style={frame}
        />
      </div>
    </div>
  );
}

/* ===== STYLES ===== */

const container: React.CSSProperties = {
  height: "100vh",
  display: "flex",
  flexDirection: "column",
  padding: 15,
  background: "#0f172a",
};

const header: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 10,
};

const title: React.CSSProperties = {
  color: "#fff",
  fontSize: 20,
};

const refreshBtn: React.CSSProperties = {
  background: "#1e293b",
  border: "none",
  color: "#fff",
  padding: "8px 12px",
  borderRadius: 10,
  cursor: "pointer",
};

const dateCard: React.CSSProperties = {
  background: "rgba(255,255,255,0.05)",
  borderRadius: 12,
  padding: 10,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 10,
};

const date: React.CSSProperties = {
  color: "#ffb3b3",
};

const activeBadge: React.CSSProperties = {
  background: "#00ffcc",
  color: "#000",
  padding: "4px 8px",
  borderRadius: 8,
  fontSize: 12,
  fontWeight: "bold",
};

const expired: React.CSSProperties = {
  color: "#ff4444",
  marginBottom: 10,
};

const viewerWrapper: React.CSSProperties = {
  flex: 1,
  borderRadius: 12,
  overflow: "hidden",
  background: "#000",
};

const frame: React.CSSProperties = {
  width: "100%",
  height: "100%",
  border: "none",
};

const greeting: React.CSSProperties = {
  color: "#94a3b8",
  fontSize: 12,
};

const empty: React.CSSProperties = {
  color: "#ffb3b3",
  textAlign: "center",
  marginTop: 50,
};

const loadingText: React.CSSProperties = {
  color: "#fff",
  textAlign: "center",
  marginTop: 50,
};