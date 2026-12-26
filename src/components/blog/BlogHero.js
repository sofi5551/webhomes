import Image from "next/image";

// Full-width photo hero, same pattern as the other pages. Falls back to a plain
// navy band when no photo is set.
export default function BlogHero({ image, alt = "", eyebrow, title, meta, subtitle, uppercase = false }) {
  return (
    <header
      style={{
        position: "relative",
        minHeight: "clamp(260px, 40vw, 440px)",
        overflow: "hidden",
        backgroundColor: "#183961",
        display: "flex",
        alignItems: "center",
      }}
    >
      {image && (
        <>
          <Image
            src={image}
            alt={alt}
            fill
            priority
            sizes="100vw"
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
          <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(15, 30, 55, 0.55)", zIndex: 1 }} />
        </>
      )}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "clamp(40px, 6vw, 72px) clamp(20px, 6.5vw, 80px)",
        }}
      >
        {eyebrow && (
          <p style={{ color: "#8fc6e6", fontWeight: 700, fontSize: 14, letterSpacing: 2, margin: "0 0 12px", textTransform: "uppercase" }}>
            {eyebrow}
          </p>
        )}
        <h1
          style={{
            color: "#ffffff",
            fontWeight: "800",
            fontSize: "clamp(26px, 4vw, 48px)",
            lineHeight: 1.2,
            letterSpacing: "1px",
            margin: 0,
            maxWidth: "860px",
            textShadow: "0 2px 12px rgba(0,0,0,0.4)",
            textTransform: uppercase ? "uppercase" : "none",
          }}
        >
          {title}
        </h1>
        {subtitle && (
          <p style={{ color: "#e3ecf5", fontSize: "clamp(14px, 1.3vw, 17px)", lineHeight: 1.7, margin: "14px 0 0", maxWidth: 640 }}>
            {subtitle}
          </p>
        )}
        {meta && <p style={{ color: "#e3ecf5", fontSize: 14, margin: "16px 0 0" }}>{meta}</p>}
      </div>
    </header>
  );
}
