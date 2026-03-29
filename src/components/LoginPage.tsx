// src/components/LoginPage.tsx

import { useState, useEffect } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { collection, query, where, getDocs } from "firebase/firestore";
import { auth, db } from "../services/firebase";
import type { Particle } from "../types";

const PARTICLE_COUNT = 25;

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [particles, setParticles] = useState<Particle[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔹 Login Handler
  const handleLogin = async () => {
    setError("");

    if (!email || !password) {
      setError("Enter email and password");
      return;
    }

    try {
      setLoading(true);

      // Sign in with Firebase Auth using email and password
      const userCredential = await signInWithEmailAndPassword(auth, email, password);

      console.log("LOGIN SUCCESS:", userCredential.user);

      // You can fetch role from Firestore if needed for redirection
      const q = query(collection(db, "users"), where("email", "==", email));
      const snap = await getDocs(q);
      if (!snap.empty) {
        const userData = snap.docs[0].data();
        console.log("User role:", userData.role);
        // redirect or store user role here
      }

    } catch (err: any) {
      console.error("LOGIN ERROR:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Create Particles
  useEffect(() => {
    const list: Particle[] = [];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      list.push({
        id: i,
        x: Math.random() * 400,
        y: Math.random() * 250,
        size: Math.random() * 4 + 2,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.4,
        opacity: Math.random() * 0.8 + 0.2,
      });
    }

    setParticles(list);
  }, []);

  // 🔹 Animate Particles
  useEffect(() => {
    const timer = setInterval(() => {
      setParticles((prev) =>
        prev.map((p) => ({
          ...p,
          x: (p.x + p.speedX + 400) % 400,
          y: (p.y + p.speedY + 250) % 250,
        }))
      );
    }, 30);

    return () => clearInterval(timer);
  }, []);

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        {particles.map((p) => (
          <div
            key={p.id}
            style={{
              position: "absolute",
              left: p.x,
              top: p.y,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              background: `rgba(255,215,0,${p.opacity})`,
              filter: "blur(1px)",
            }}
          />
        ))}

        <h1 style={titleStyle}>AAYTAN</h1>
        <h2 style={subtitleStyle}>Academy</h2>
        <p style={taglineStyle}>Unravel Your True Potential</p>

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
        />

        {error && <p style={{ color: "#ff8080" }}>{error}</p>}

        <button onClick={handleLogin} style={buttonStyle} disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </div>
    </div>
  );
}

/* ===== STYLES SAME AS BEFORE ===== */

const containerStyle: React.CSSProperties = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg, #120000, #0a0a0a)",
  fontFamily: "Poppins, sans-serif",
};

const cardStyle: React.CSSProperties = {
  position: "relative",
  width: 420,
  padding: 40,
  borderRadius: 24,
  background: "rgba(255,255,255,0.06)",
  backdropFilter: "blur(18px)",
  boxShadow: "0 0 40px rgba(118,0,0,0.7)",
  textAlign: "center",
  overflow: "hidden",
};

const titleStyle: React.CSSProperties = {
  color: "#760000",
  fontSize: "3.5rem",
  marginBottom: 0,
  textShadow: "0 0 20px #760000",
};

const subtitleStyle: React.CSSProperties = {
  color: "#760000",
  fontSize: "1.6rem",
  marginBottom: 20,
};

const taglineStyle: React.CSSProperties = {
  color: "#f2b7ae",
  marginBottom: 30,
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: 14,
  marginBottom: 18,
  borderRadius: 14,
  border: "none",
  background: "rgba(0,0,0,0.35)",
  color: "#fff",
  outline: "none",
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