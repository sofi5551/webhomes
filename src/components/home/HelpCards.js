import Link from "next/link";

const cards = [
  {
    title: "Selling in Tennessee",
    desc: "We buy houses as-is from Tennessee homeowners. No repairs, listings or showings.",
    href: "/sell-my-house-fast-tennessee",
  },
  {
    title: "Inherited House",
    desc: "Inherited a property you don't want to manage? Get a no-obligation offer as it is.",
    href: "/sell-inherited-house-as-is",
  },
  {
    title: "Before Foreclosure",
    desc: "Behind on your mortgage? See whether selling could be an option to explore.",
    href: "/sell-my-house-before-foreclosure",
  },
];

export default function HelpCards() {
  return (
    <section
      style={{
        backgroundColor: "#ffffff",
        padding: "clamp(48px, 6vw, 88px) clamp(16px, 4vw, 48px)",
      }}
    >
      <div style={{ textAlign: "center", marginBottom: "clamp(32px, 4vw, 48px)" }}>
        <h2
          style={{
            color: "#183961",
            fontWeight: "800",
            fontSize: "clamp(26px, 4vw, 48px)",
            letterSpacing: "3px",
            margin: "0 0 10px",
            textTransform: "uppercase",
          }}
        >
          How Can We Help?
        </h2>
        <p
          style={{
            color: "#5aa6d1",
            fontWeight: "700",
            fontSize: "clamp(14px, 1.4vw, 18px)",
            margin: 0,
          }}
        >
          Choose the situation that fits you
        </p>
      </div>

      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "clamp(16px, 2vw, 28px)",
        }}
      >
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            style={{
              display: "block",
              backgroundColor: "#F0F0F0",
              borderRadius: "12px",
              padding: "clamp(24px, 3vw, 36px)",
              textDecoration: "none",
              borderTop: "3px solid #5aa6d1",
            }}
          >
            <h3
              style={{
                color: "#183961",
                fontWeight: "700",
                fontSize: "clamp(18px, 1.8vw, 22px)",
                margin: "0 0 10px",
              }}
            >
              {card.title}
            </h3>
            <p
              style={{
                color: "#555",
                fontSize: "clamp(13px, 1.1vw, 15px)",
                lineHeight: 1.7,
                margin: "0 0 16px",
              }}
            >
              {card.desc}
            </p>
            <span style={{ color: "#5aa6d1", fontWeight: "600", fontSize: "14px" }}>
              Learn more &rarr;
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
