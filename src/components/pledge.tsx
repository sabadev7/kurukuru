"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export function Pledge({ username }: { username: string }) {
  const router = useRouter();
  const [count, setCount] = useState(0);
  const [pledged, setPledged] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    axios.get("/api/pledge")
      .then((res) => setCount(res.data.count))
      .catch(() => {});
  }, []);

  const handlePledge = async () => {
    if (!username) {
      router.push("/login");
      return;
    }
    try {
      setLoading(true);
      const res = await axios.post("/api/pledge");
      setCount(res.data.count);
      setPledged(true);
    } catch (error: any) {
      const msg = error.response?.data?.error;
      if (msg === "already pledged") setPledged(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="pledge" style={{
      background: "#f5ede0",
      padding: "3rem 2rem 11.5rem",
    }}>
      <div style={{
        maxWidth: "860px",
        margin: "0 auto",
        background: "#3E2C1C",
        borderRadius: "24px",
        padding: "2.5rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: "1.5rem",
      }}>

        {/* eyebrow pill */}
        <span style={{
          alignSelf: "center",
          background: "oklch(0.58 0.15 41)",
          color: "white",
          fontSize: "0.72rem",
          fontWeight: "700",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          padding: "0.35rem 1.1rem",
          borderRadius: "999px",
        }}>
          Community Pledge
        </span>

        {/* headline — typographic layout */}
        <div style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
        }}>
          {/* left — stacked text */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0rem" }}>
            <span style={{
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              fontWeight: "800",
              color: "#FAE7D6",
              lineHeight: 1,
              paddingLeft: "5.0rem",
            }}>
              Why
            </span>
            <span style={{
              fontSize: "clamp(0.85rem, 1.5vw, 1.1rem)",
              fontWeight: "400",
              color: "rgba(250,231,214,0.6)",
              lineHeight: 1.4,
              paddingLeft: "12rem",
            }}>
              give it away instead of
            </span>
            <span style={{
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              fontWeight: "900",
              color: "oklch(0.58 0.15 41)",
              lineHeight: 1,
              fontStyle: "italic",
              paddingLeft: "5.0rem",
            }}>
              selling
            </span>
            <span style={{
              fontSize: "clamp(0.85rem, 1.5vw, 1.1rem)",
              fontWeight: "400",
              color: "rgba(250,231,214,0.6)",
              lineHeight: 1.4,
              paddingLeft: "13rem",
            }}>
              it for pocket change
            </span>
          </div>

          {/* right — large question mark */}
          <span style={{
            fontSize: "clamp(5rem, 10vw, 8rem)",
            fontWeight: "900",
            color: "rgba(250,231,214,0.9)",
            lineHeight: 1,
            userSelect: "none",
            flexShrink: 0,
            paddingRight: "8.0rem",
          }}>
            ?
          </span>
        </div>

        {/* body */}
        <div style={{
          borderLeft: "3px solid oklch(0.58 0.15 41)",
          paddingLeft: "1.25rem",
        }}>
          <p style={{
            fontSize: "0.88rem",
            color: "rgba(250,231,214,0.65)",
            lineHeight: "1.85",
            margin: 0,
          }}>
            Because that old lamp, that unused toolkit, that stack of books —
            they're worth far more than a few coins to the right person.
            When you give freely, you're not just clearing space. You're making
            a contribution to a better society, strengthening community harmony,
            and choosing voluntary aid over profit.
          </p>
        </div>

        {/* highlighted closing line */}
        <p style={{
          alignSelf: "center",
          fontSize: "0.95rem",
          fontWeight: "700",
          color: "#FAE7D6",
          textAlign: "center",
          margin: 0,
        }}>
          That's what shapes a better future.
          <span style={{
            display: "block",
            width: "48px",
            height: "3px",
            background: "oklch(0.58 0.15 41)",
            borderRadius: "999px",
            margin: "0.65rem auto 0",
          }} />
        </p>

        {/* pledge quote */}
        <p style={{
          alignSelf: "center",
          fontSize: "0.88rem",
          fontStyle: "italic",
          color: "rgba(250,231,214,0.45)",
          textAlign: "center",
          maxWidth: "560px",
          margin: 0,
          lineHeight: "1.75",
        }}>
          "I pledge to share at least one thing I no longer need — freely,
          willingly, and with the belief that community is built one kind
          act at a time."
        </p>

        {/* divider */}
        <div style={{
          width: "100%",
          height: "1px",
          background: "rgba(250,231,214,0.1)",
        }} />

        {/* bottom row — count left, button right */}
        <div style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "4rem",
        }}>

          {/* count */}
          <div style={{ textAlign: "center" }}>
            <p style={{
              fontSize: "2.5rem",
              fontWeight: "800",
              color: "oklch(0.58 0.15 41)",
              margin: 0,
              lineHeight: 1,
            }}>
              {count.toLocaleString()}
            </p>
            <p style={{
              fontSize: "0.75rem",
              color: "rgba(250,231,214,0.4)",
              margin: "0.3rem 0 0",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}>
              people have pledged
            </p>
          </div>

          {/* button */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
            <button
              onClick={handlePledge}
              disabled={loading || pledged}
              style={{
                padding: "0.8rem 2rem",
                background: pledged ? "transparent" : "oklch(0.58 0.15 41)",
                color: pledged ? "rgba(250,231,214,0.35)" : "white",
                border: pledged ? "1.5px solid rgba(250,231,214,0.15)" : "none",
                borderRadius: "999px",
                fontSize: "0.95rem",
                fontWeight: "700",
                cursor: pledged || loading ? "not-allowed" : "pointer",
                transition: "opacity 0.2s ease",
              }}
            >
              {loading ? "Submitting..." : pledged ? "✓ You've Pledged" : "🤝 I Take the Pledge"}
            </button>

            {!username && (
              <p style={{
                fontSize: "0.75rem",
                color: "rgba(250,231,214,0.3)",
                margin: 0,
                textAlign: "center",
              }}>
                You'll be asked to sign in first.
              </p>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}