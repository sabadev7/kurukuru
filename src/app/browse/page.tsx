"use client";
import { useState, useEffect } from "react";
import axios from "axios";

interface Item {
  _id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  listedByUsername: string;
  createdAt: string;
}

const categories = ["All", "Books", "Clothes", "Electronics", "Furniture", "Tech Gadgets", "Other"];

export default function BrowsePage() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    axios.get("/api/items")
      .then((res) => setItems(res.data.items))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = activeCategory === "All"
    ? items
    : items.filter((item) => item.category === activeCategory);

  return (
    <div style={{ minHeight: "100vh", background: "#f5ede0", fontFamily: "sans-serif" }}>

      {/* header */}
      <div style={{
        background: "#3E2C1C",
        padding: "3rem 2rem 3.5rem",
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "1rem",
      }}>
        <a href="/" style={{
          alignSelf: "flex-start",
          marginLeft: "calc(50% - 380px)",
          fontSize: "0.82rem",
          color: "rgba(250,231,214,0.5)",
          textDecoration: "none",
        }}>
          ← Back to Home
        </a>

        <span style={{
          background: "oklch(0.58 0.15 41)",
          color: "white",
          fontSize: "0.72rem",
          fontWeight: "700",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          padding: "0.35rem 1.1rem",
          borderRadius: "999px",
        }}>
          Community Treasures
        </span>

        <h1 style={{
          fontSize: "clamp(2rem, 5vw, 3.2rem)",
          fontWeight: "900",
          color: "#FAE7D6",
          margin: 0,
          lineHeight: 1.15,
          maxWidth: "640px",
        }}>
          Things Given Freely. Yours to Claim.
        </h1>

        <p style={{
          fontSize: "0.95rem",
          color: "rgba(250,231,214,0.6)",
          maxWidth: "500px",
          lineHeight: "1.75",
          margin: 0,
        }}>
          Every item here was donated by a neighbour who believed it deserved
          a second life. Take what you need — it's completely free.
        </p>

        {/* stats row */}
        <div style={{
          display: "flex",
          gap: "3rem",
          marginTop: "0.5rem",
          flexWrap: "wrap",
          justifyContent: "center",
        }}>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: "1.8rem", fontWeight: "800", color: "oklch(0.58 0.15 41)", margin: 0, lineHeight: 1 }}>
              {items.length}
            </p>
            <p style={{ fontSize: "0.75rem", color: "rgba(250,231,214,0.4)", margin: "0.25rem 0 0", textTransform: "uppercase", letterSpacing: "0.08em" }}>
              items available
            </p>
          </div>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: "1.8rem", fontWeight: "800", color: "oklch(0.58 0.15 41)", margin: 0, lineHeight: 1 }}>
              100%
            </p>
            <p style={{ fontSize: "0.75rem", color: "rgba(250,231,214,0.4)", margin: "0.25rem 0 0", textTransform: "uppercase", letterSpacing: "0.08em" }}>
              free, always
            </p>
          </div>
        </div>
      </div>

      {/* category filter */}
      <div style={{
        maxWidth: "1100px",
        margin: "2.5rem auto 0",
        padding: "0 2rem",
        display: "flex",
        gap: "0.6rem",
        flexWrap: "wrap",
      }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: "0.45rem 1.1rem",
              borderRadius: "999px",
              border: activeCategory === cat ? "none" : "1.5px solid oklch(0.88 0.02 80)",
              background: activeCategory === cat ? "#3E2C1C" : "white",
              color: activeCategory === cat ? "white" : "#3E2C1C",
              fontSize: "0.82rem",
              fontWeight: "600",
              cursor: "pointer",
              transition: "all 0.15s ease",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* main content */}
      <div style={{
        maxWidth: "1100px",
        margin: "2rem auto 4rem",
        padding: "0 2rem",
      }}>

        {/* loading */}
        {loading && (
          <div style={{ textAlign: "center", padding: "5rem 0", color: "oklch(0.5 0.03 60)" }}>
            <p style={{ fontSize: "1rem" }}>Loading treasures...</p>
          </div>
        )}

        {/* empty state */}
        {!loading && filtered.length === 0 && (
          <div style={{
            textAlign: "center",
            padding: "5rem 2rem",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1.25rem",
          }}>
            <div style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              background: "rgba(62,44,28,0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "2rem",
            }}>
              📦
            </div>
            <h2 style={{ fontSize: "1.4rem", fontWeight: "800", color: "#3E2C1C", margin: 0 }}>
              {activeCategory === "All" ? "No treasures yet" : `No ${activeCategory} listed yet`}
            </h2>
            <p style={{ fontSize: "0.9rem", color: "oklch(0.5 0.03 60)", maxWidth: "400px", lineHeight: "1.7", margin: 0 }}>
              Be the first to donate something. Every great community starts
              with one act of generosity.
            </p>
            
              <a href="/list-item"
              style={{
                marginTop: "0.5rem",
                padding: "0.75rem 1.75rem",
                background: "#3E2C1C",
                color: "white",
                borderRadius: "999px",
                fontSize: "0.9rem",
                fontWeight: "700",
                textDecoration: "none",
              }}
            >
              Donate the first item →
            </a>
          </div>
        )}

        {/* items grid */}
        {!loading && filtered.length > 0 && (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "1.5rem",
          }}>
            {filtered.map((item) => (
              <div
                key={item._id}
                style={{
                  background: "white",
                  borderRadius: "16px",
                  overflow: "hidden",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                  display: "flex",
                  flexDirection: "column",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 8px 24px rgba(62,44,28,0.12)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 1px 3px rgba(0,0,0,0.06)";
                }}
              >
                {/* image */}
                <div style={{ width: "100%", height: "200px", overflow: "hidden", background: "oklch(0.93 0.02 84)" }}>
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>

                {/* content */}
                <div style={{ padding: "1.25rem", display: "flex", flexDirection: "column", gap: "0.6rem", flex: 1 }}>
                  {/* category pill */}
                  <span style={{
                    width: "fit-content",
                    background: "oklch(0.93 0.02 84)",
                    color: "#3E2C1C",
                    fontSize: "0.7rem",
                    fontWeight: "700",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    padding: "0.25rem 0.75rem",
                    borderRadius: "999px",
                  }}>
                    {item.category}
                  </span>

                  {/* title */}
                  <h3 style={{ fontSize: "1rem", fontWeight: "700", color: "#3E2C1C", margin: 0, lineHeight: 1.3 }}>
                    {item.title}
                  </h3>

                  {/* description */}
                  <p style={{
                    fontSize: "0.82rem",
                    color: "oklch(0.5 0.03 60)",
                    lineHeight: "1.65",
                    margin: 0,
                    flex: 1,
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}>
                    {item.description}
                  </p>

                  {/* footer */}
                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginTop: "0.5rem",
                    paddingTop: "0.75rem",
                    borderTop: "1px solid oklch(0.93 0.02 84)",
                  }}>
                    <p style={{ fontSize: "0.75rem", color: "oklch(0.6 0.03 60)", margin: 0 }}>
                      by <strong>{item.listedByUsername}</strong>
                    </p>
                    <span style={{
                      fontSize: "0.75rem",
                      fontWeight: "700",
                      color: "oklch(0.58 0.15 41)",
                      background: "rgba(oklch(0.58 0.15 41), 0.08)",
                    }}>
                      FREE
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}