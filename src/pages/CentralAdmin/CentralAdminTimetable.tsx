import { useState, useEffect } from "react";
import { db } from "../../services/firebase";
import { doc, setDoc, serverTimestamp, getDoc } from "firebase/firestore";

const CLASSES = ["8", "9", "10", "11", "12"];

export default function CentralAdminTimetable() {
  const [selectedClass, setSelectedClass] = useState("8");
  const [link, setLink] = useState("");
  const [msg, setMsg] = useState("");
  const [savedLink, setSavedLink] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const convertToPreview = (url: string) => {
    if (url.includes("/view")) {
      return url.replace("/view", "/preview");
    }
    return url;
  };

  const isCurrentTimetable = (start: string, end: string) => {
    if (!start || !end) return false;
    const now = new Date();
    const s = new Date(start);
    const e = new Date(end);
    return now >= s && now <= e;
  };

  const loadTimetable = async () => {
    try {
      const ref = doc(db, "timetables", `class_${selectedClass}`);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        const data = snap.data();
        setSavedLink(data.link || "");
        setStartDate(data.startDate || "");
        setEndDate(data.endDate || "");
      } else {
        setSavedLink("");
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadTimetable();
  }, [selectedClass]);

  const handleSave = async () => {
    if (!startDate || !endDate) {
      setMsg("❌ Please select start and end date");
      return;
    }
    if (new Date(startDate) > new Date(endDate)) {
      setMsg("❌ Start date cannot be after end date");
      return;
    }

    if (!link.includes("drive.google.com")) {
      setMsg("❌ Please paste a valid Google Drive link");
      return;
    }

    const finalLink = convertToPreview(link);

    try {
      const target = selectedClass === "ALL" ? CLASSES : [selectedClass];

      for (const cls of target) {
        await setDoc(doc(db, "timetables", `class_${cls}`), {
          link: finalLink,
          startDate,
          endDate,
          updatedAt: serverTimestamp(),
        });
      }

      setSavedLink(finalLink);
      setLink("");
      setMsg("✅ Timetable uploaded successfully");
    } catch (err) {
      console.error(err);
      setMsg("❌ Failed to upload timetable");
    }
  };

  return (
    <div style={pageStyle}>
      <h2 style={titleStyle}>Upload Weekly Timetable</h2>

      <select
        value={selectedClass}
        onChange={(e) => setSelectedClass(e.target.value)}
        style={selectStyle}
      >
        <option value="ALL">All Classes (8–12)</option>
        {CLASSES.map((c) => (
          <option key={c} value={c}>
            Class {c}
          </option>
        ))}
      </select>

      <div style={{ display: "flex", gap: 10, marginBottom: 15 }}>
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          style={inputStyle}
        />
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          style={inputStyle}
        />
      </div>

      <input
        placeholder="Paste Google Drive link (auto preview supported)"
        value={link}
        onChange={(e) => setLink(e.target.value)}
        style={inputStyle}
      />

      <button type="button" onClick={handleSave} style={buttonStyle}>
        Save Timetable
      </button>

      {msg && <p style={{ marginTop: 15 }}>{msg}</p>}

      {savedLink && (
        <div style={{ marginTop: 30 }}>
          <p style={{ color: "#ccc", marginBottom: 5 }}>
            Saved Timetable:
          </p>
          {startDate && endDate && (
            <div style={{ marginBottom: 10 }}>
              <p style={{ color: "#ffb3b3" }}>
                {startDate} → {endDate}
              </p>
              {isCurrentTimetable(startDate, endDate) && (
                <p style={{ color: "#00ffcc", fontSize: 13 }}>
                  ✅ Current Active Timetable
                </p>
              )}
            </div>
          )}

          <iframe
            src={savedLink}
            width="100%"
            height="400"
            style={{ border: "none", borderRadius: 12 }}
          />
        </div>
      )}

      {/* 🔥 LIVE PREVIEW */}
      {link && (
        <div style={{ marginTop: 20 }}>
          <p style={{ color: "#ccc", marginBottom: 10 }}>Preview:</p>
          <iframe
            src={convertToPreview(link)}
            width="100%"
            height="300"
            style={{ border: "none", borderRadius: 12 }}
            allow="autoplay"
          />
        </div>
      )}
    </div>
  );
}

/* ===== Styles ===== */

const pageStyle: React.CSSProperties = {
  maxWidth: 520,
  margin: "auto",
  padding: 30,
  background: "rgba(255,255,255,0.06)",
  borderRadius: 20,
  boxShadow: "0 0 25px rgba(118,0,0,0.6)",
};

const titleStyle: React.CSSProperties = {
  color: "#ffb3b3",
  marginBottom: 25,
  textAlign: "center",
};

const selectStyle: React.CSSProperties = {
  width: "100%",
  padding: 14,
  borderRadius: 12,
  marginBottom: 18,
  background: "rgba(0,0,0,0.4)",
  color: "#fff",
  border: "1px solid #760000",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: 14,
  borderRadius: 12,
  marginBottom: 20,
  background: "rgba(0,0,0,0.4)",
  color: "#fff",
  border: "1px solid #760000",
};

const buttonStyle: React.CSSProperties = {
  width: "100%",
  padding: 16,
  borderRadius: 14,
  background: "linear-gradient(90deg,#760000,#ffb3b3)",
  border: "none",
  fontWeight: "bold",
  cursor: "pointer",
};