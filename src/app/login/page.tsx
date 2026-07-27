"use client";
import Link from "next/link";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";

export default function loginPage() {
  const router = useRouter();
  const [user, setUser] = React.useState({ email: "", password: "" });
  const [buttonDisabled, setButtonDisabled] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const onLogin = async () => {
    try {
      setLoading(true);
      const response = await axios.post("/api/users/login", user);
      console.log("Login success", response.data);
      toast.success("Login success");
      router.push("/profile");
    } catch (error: any) {
      console.log("Login failed", error.message);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user.email.length > 0 && user.password.length > 0) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [user]);

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "sans-serif" }}>

      {/* left — branding */}
      <div style={{ flex: 1, background: "oklch(0.27 0.03 52)", display: "flex", flexDirection: "column", justifyContent: "center", padding: "3rem", color: "white" }}>
        <a href="/" style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "3rem", textDecoration: "none" }}>
          <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "oklch(0.58 0.15 41)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: "16px", color: "white" }}>↻</span>
          </div>
          <span style={{ fontSize: "1.2rem", fontWeight: "600", color: "white" }}>Kuru-Kuru</span>
        </a>
        <h1 style={{ fontSize: "2.5rem", fontWeight: "700", lineHeight: "1.2", marginBottom: "1.5rem", color: "white" }}>
          "Nothing goes to waste until we forget to share it."
        </h1>
        <p style={{ fontSize: "1rem", color: "rgba(255,255,255,0.65)", lineHeight: "1.7" }}>
          A hyper-local exchange where neighbours give away things they no longer need — for free.
        </p>
        <div style={{ marginTop: "4rem" }}>
          <p style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.4)" }}>Already part of the community?</p>
          <p style={{ fontSize: "0.95rem", color: "rgba(255,255,255,0.7)" }}>Sign in and keep the circle going.</p>
        </div>
      </div>

      {/* right — form */}
      <div style={{ flex: 1, background: "oklch(0.97 0.014 84)", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "3rem" }}>
        <div style={{ width: "100%", maxWidth: "400px" }}>
          <h2 style={{ fontSize: "1.75rem", fontWeight: "700", color: "oklch(0.27 0.03 52)", marginBottom: "0.5rem" }}>
            {loading ? "Signing in..." : "Welcome back"}
          </h2>
          <p style={{ color: "oklch(0.5 0.03 60)", marginBottom: "2rem", fontSize: "0.95rem" }}>
            Login to your account
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div>
              <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "500", color: "oklch(0.27 0.03 52)", marginBottom: "0.4rem" }}>Email</label>
              <input
                id="email"
                type="text"
                value={user.email}
                onChange={(e) => setUser({ ...user, email: e.target.value })}
                placeholder="you@example.com"
                style={{ width: "100%", padding: "0.65rem 1rem", border: "1.5px solid oklch(0.88 0.02 80)", borderRadius: "10px", fontSize: "0.95rem", background: "white", outline: "none", color: "oklch(0.27 0.03 52)", boxSizing: "border-box" }}
              />
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.85rem", fontWeight: "500", color: "oklch(0.27 0.03 52)", marginBottom: "0.4rem" }}>Password</label>
              <input
                id="password"
                type="password"
                value={user.password}
                onChange={(e) => setUser({ ...user, password: e.target.value })}
                placeholder="••••••••"
                style={{ width: "100%", padding: "0.65rem 1rem", border: "1.5px solid oklch(0.88 0.02 80)", borderRadius: "10px", fontSize: "0.95rem", background: "white", outline: "none", color: "oklch(0.27 0.03 52)", boxSizing: "border-box" }}
              />
            </div>

            <button
              onClick={onLogin}
              disabled={buttonDisabled}
              style={{ width: "100%", padding: "0.75rem", background: buttonDisabled ? "oklch(0.88 0.02 80)" : "oklch(0.58 0.15 41)", color: buttonDisabled ? "oklch(0.5 0.03 60)" : "white", border: "none", borderRadius: "10px", fontSize: "0.95rem", fontWeight: "600", cursor: buttonDisabled ? "not-allowed" : "pointer", transition: "background 0.2s ease" }}
            >
              {loading ? "logging in..." : "Log in"}
            </button>
          </div>

          <div style={{ marginTop: "1.5rem", display: "flex", flexDirection: "column", gap: "0.75rem", alignItems: "center" }}>
            <p style={{ fontSize: "0.9rem", color: "oklch(0.5 0.03 60)" }}>
              Don't have an account?{" "}
              <Link href="/signup" style={{ color: "oklch(0.58 0.15 41)", fontWeight: "600" }}>Sign up</Link>
            </p>
            <Link href="/" style={{ fontSize: "0.85rem", color: "oklch(0.5 0.03 60)" }}>← Back to Home</Link>
          </div>
        </div>
      </div>

    </div>
  );
}