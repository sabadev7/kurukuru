export default function FindShelfPage() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#f5ede0",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "5rem 2rem 3rem",
      fontFamily: "sans-serif",
    }}>

      {/* back link */}
      <div style={{ width: "100%", maxWidth: "700px" }}>
        <a href="/" style={{
          fontSize: "0.85rem",
          color: "oklch(0.5 0.03 60)",
          textDecoration: "none",
          display: "flex",
          alignItems: "center",
          gap: "6px",
        }}>
            
          ← Back to Home
        </a>
      </div>

      {/* center content */}
      <div style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        maxWidth: "700px",
        gap: "2.5rem",
        padding: "3rem 0",
      }}>

        {/* coming soon heading */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <span style={{
            fontSize: "0.75rem",
            fontWeight: "700",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "oklch(0.58 0.15 41)",
          }}>
            Shelves
          </span>
          <h1 style={{
            fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
            fontWeight: "900",
            color: "#3E2C1C",
            margin: 0,
            lineHeight: 1.1,
          }}>
            Coming Soon...
          </h1>
        </div>

        {/* divider */}
        <div style={{
          width: "48px",
          height: "3px",
          background: "oklch(0.58 0.15 41)",
          borderRadius: "999px",
        }} />

        {/* welcome message */}
        <div style={{
          background: "#3E2C1C",
          borderRadius: "20px",
          padding: "2rem 2.5rem",
          textAlign: "left",
          display: "flex",
          flexDirection: "column",
          gap: "1.25rem",
        }}>
          <p style={{
            fontSize: "1rem",
            fontWeight: "600",
            color: "#FAE7D6",
            margin: 0,
            textAlign: "center",
          }}>
            Welcome to the Kuru-Kuru Shelf!
          </p>
          <p style={{
            fontSize: "0.88rem",
            color: "rgba(250,231,214,0.65)",
            lineHeight: "1.8",
            margin: 0,
            textAlign: "center",
          }}>
            Our community thrives on trust and the beauty of sharing. Before claiming
            a donated item, we ask all members to agree to our core values:
          </p>

          {/* values list */}
          <div style={{ display: "flex", flexDirection: "column", gap: "2.8rem" }}>
            {[
              {
                title: " Honor the Gift",
                text: "These items were donated out of kindness. Please use them well, and never sell them for profit.",
              },
              {
                title: " Keep it Spinning",
                text: "When you no longer need the item, bring it back to the community.",
              },
              {
                title: " The Circle of Life",
                text: "By passing things on, we ensure nothing goes to waste and the cycle of giving continues!",
              },
            ].map((item) => (
              <div key={item.title} style={{
                borderLeft: "3px solid oklch(0.58 0.15 41)",
                paddingLeft: "1rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.25rem",
              }}>
                <p style={{
                  fontSize: "0.88rem",
                  fontWeight: "700",
                  color: "#FAE7D6",
                  margin: 0,
                }}>
                  {item.title}
                </p>
                <p style={{
                  fontSize: "0.82rem",
                  color: "rgba(250,231,214,0.6)",
                  margin: 0,
                  lineHeight: "1.7",
                }}>
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* bottom — location */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "6px",
        color: "oklch(0.6 0.03 60)",
        fontSize: "0.8rem",
      }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
          <circle cx="12" cy="10" r="3"/>
        </svg>
        Location-based shelves coming to your neighbourhood soon
      </div>

    </div>
  );
}