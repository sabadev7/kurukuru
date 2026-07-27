export default function GuidelinesPage() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#f5ede0",
      fontFamily: "sans-serif",
    }}>

      {/* header */}
      <div style={{
        background: "#3E2C1C",
        padding: "3rem 2rem 4rem",
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "1rem",
      }}>
        <a href="/" style={{
          alignSelf: "flex-start",
          marginLeft: "calc(50% - 350px)",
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
          Community Guidelines
        </span>

        <h1 style={{
          fontSize: "clamp(2rem, 5vw, 3.5rem)",
          fontWeight: "900",
          color: "#FAE7D6",
          margin: 0,
          lineHeight: 1.15,
          maxWidth: "700px",
        }}>
          The Circle Only Works If We All Play Fair.
        </h1>
        <p style={{
          fontSize: "1rem",
          color: "rgba(250,231,214,0.6)",
          maxWidth: "560px",
          lineHeight: "1.75",
          margin: 0,
        }}>
          Kuru-Kuru is built on trust, equality, and the belief that giving freely
          makes this world a better place. These guidelines keep that circle spinning.
        </p>
      </div>

      {/* main content */}
      <div style={{
        maxWidth: "760px",
        margin: "0 auto",
        padding: "4rem 2rem",
        display: "flex",
        flexDirection: "column",
        gap: "3rem",
      }}>

        {/* section 1 — who is this for */}
        <Section
          emoji="🌍"
          title="Who Is Kuru-Kuru For?"
          content={[
            "Kuru-Kuru is for everyone — every city, every country, every background. This is a global idea built on a simple human truth: we all have something to give, and someone out there needs exactly that thing.",
            "Whether you're donating a book that changed your life or claiming a toolkit that helps you build yours — you belong here.",
          ]}
        />

        {/* section 2 — what can be listed */}
        <Section
          emoji="📦"
          title="What Can Be Donated?"
          content={[
            "You can list items that have genuine value to someone else — things you believe can make a real difference in another person's life.",
          ]}
          list={[
            "Books, educational materials, stationery",
            "Clothes, shoes, accessories",
            "Electronics, tech gadgets, chargers, accessories",
            "Furniture, home essentials, kitchenware",
            "Anything you genuinely believe someone needs more than you do",
          ]}
        />

        {/* section 3 — strictly not allowed */}
        <Section
          emoji="🚫"
          title="What Is Strictly Not Allowed?"
          highlight
          content={[
            "Kuru-Kuru is not a marketplace. It is not a buying and selling platform. It serves a far greater purpose — and that purpose must be protected.",
          ]}
          list={[
            "Selling or attempting to sell any received donated item — this is a permanent ban offence",
            "Listing expired, damaged beyond use, or hazardous items",
            "Listing illegal, stolen, or unauthorised items of any kind",
            "Using the platform for commercial gain or personal profit in any form",
          ]}
          footer="Kuru-Kuru bears no responsibility for items listed by users that are found to be illegal, stolen, or unauthorised. All listings are the sole responsibility of the person who submits them."
        />

        {/* section 4 — community conduct */}
        <Section
          emoji="🤝"
          title="How We Treat Each Other"
          content={[
            "This community is only as strong as its respect for one another. No gender, race, age, background, or status is prioritised here — everyone stands equal, both as a giver and as a receiver.",
          ]}
          list={[
            "Be respectful and kind in all interactions",
            "If you claim an item, show up on time — someone held that for you",
            "No ghosting — if plans change, communicate promptly",
            "No jealousy, no discrimination — every person deserves equal access",
            "Treat every donated item with the dignity of the person who gave it",
          ]}
        />

        {/* section 5 — consequences */}
        <Section
          emoji="⚖️"
          title="What Happens If Rules Are Broken?"
          content={[
            "We believe in second chances — but not at the cost of the community.",
          ]}
          list={[
            "First offence: a formal warning with a review of the violation",
            "Second offence: temporary suspension from the platform",
            "Severe or repeated violations: permanent removal from Kuru-Kuru",
            "Selling of donated items: immediate and permanent ban at the device level — no exceptions",
          ]}
        />

        {/* section 6 — FAQ */}
        <div style={{
          background: "#3E2C1C",
          borderRadius: "20px",
          padding: "2rem 2.5rem",
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem",
        }}>
          <p style={{
            fontSize: "0.72rem",
            fontWeight: "700",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "oklch(0.58 0.15 41)",
            margin: 0,
          }}>
            Quick Answers
          </p>

          <FAQItem
            question="Does my item get listed instantly?"
            answer="Not immediately. After you submit a donation, our stewardship team reviews it first to ensure it meets community standards. Once approved, your item goes live. This keeps Kuru-Kuru safe, trustworthy, and true to its purpose."
          />

          <div style={{ height: "1px", background: "rgba(250,231,214,0.1)" }} />

          <FAQItem
            question="Who reviews my listing?"
            answer="Our Stewards — trusted community members and moderators who volunteer to keep the platform safe. They are not corporate administrators; they are people who believe in this mission just as much as you do."
          />

          <div style={{ height: "1px", background: "rgba(250,231,214,0.1)" }} />

          <FAQItem
            question="What if my item is rejected?"
            answer="You'll receive a clear reason. Most rejections are simple fixes — a better description, a clearer photo, or a category correction. You're always welcome to resubmit."
          />
        </div>

        {/* closing */}
        <div style={{ textAlign: "center", display: "flex", flexDirection: "column", gap: "1rem", alignItems: "center" }}>
          <div style={{ width: "48px", height: "3px", background: "oklch(0.58 0.15 41)", borderRadius: "999px" }} />
          <p style={{
            fontSize: "1rem",
            fontStyle: "italic",
            color: "#3E2C1C",
            maxWidth: "500px",
            lineHeight: "1.75",
            margin: 0,
          }}>
            "Nothing goes to waste until we forget to share it. These guidelines
            exist so we never forget."
          </p>
          <a href="/" style={{
            marginTop: "0.5rem",
            padding: "0.75rem 2rem",
            background: "oklch(0.58 0.15 41)",
            color: "white",
            borderRadius: "999px",
            fontSize: "0.9rem",
            fontWeight: "700",
            textDecoration: "none",
          }}>
            Back to Kuru-Kuru →
          </a>
        </div>

      </div>
    </div>
  );
}

// reusable section component
function Section({
  emoji,
  title,
  content,
  list,
  footer,
  highlight,
}: {
  emoji: string;
  title: string;
  content: string[];
  list?: string[];
  footer?: string;
  highlight?: boolean;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <span style={{ fontSize: "1.5rem" }}>{emoji}</span>
        <h2 style={{
          fontSize: "1.15rem",
          fontWeight: "800",
          color: "#3E2C1C",
          margin: 0,
        }}>
          {title}
        </h2>
      </div>

      <div style={{
        borderLeft: `3px solid ${highlight ? "#e05c3a" : "oklch(0.58 0.15 41)"}`,
        paddingLeft: "1.25rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.75rem",
      }}>
        {content.map((para, i) => (
          <p key={i} style={{
            fontSize: "0.9rem",
            color: "oklch(0.38 0.03 55)",
            lineHeight: "1.8",
            margin: 0,
          }}>
            {para}
          </p>
        ))}

        {list && (
          <ul style={{ margin: 0, paddingLeft: "1.25rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {list.map((item, i) => (
              <li key={i} style={{
                fontSize: "0.88rem",
                color: "oklch(0.38 0.03 55)",
                lineHeight: "1.7",
              }}>
                {item}
              </li>
            ))}
          </ul>
        )}

        {footer && (
          <p style={{
            fontSize: "0.8rem",
            color: "oklch(0.55 0.03 60)",
            fontStyle: "italic",
            lineHeight: "1.7",
            margin: 0,
            paddingTop: "0.5rem",
            borderTop: "1px solid oklch(0.88 0.02 80)",
          }}>
            {footer}
          </p>
        )}
      </div>
    </div>
  );
}

// reusable FAQ item
function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
      <p style={{
        fontSize: "0.92rem",
        fontWeight: "700",
        color: "#FAE7D6",
        margin: 0,
      }}>
        {question}
      </p>
      <p style={{
        fontSize: "0.85rem",
        color: "rgba(250,231,214,0.6)",
        lineHeight: "1.75",
        margin: 0,
      }}>
        {answer}
      </p>
    </div>
  );
}