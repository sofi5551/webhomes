import Link from "next/link";
import Seo from "@/components/Seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Seo
        path="/404"
        title="Page Not Found | Webhomes"
        description="The page you are looking for could not be found."
        noindex
      />
      <Navbar />
      <section
        style={{
          maxWidth: "720px",
          margin: "0 auto",
          padding: "clamp(64px, 12vw, 140px) 20px",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "clamp(28px, 5vw, 44px)", fontWeight: 600, marginBottom: 16 }}>
          Page not found
        </h1>
        <p style={{ marginBottom: 32, color: "#555" }}>
          Sorry, we could not find that page. Use the links below to get back on track.
        </p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <Link
            href="/"
            style={{
              background: "#5aa6d1",
              color: "#fff",
              padding: "12px 28px",
              borderRadius: 999,
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            Go to Home
          </Link>
          <Link
            href="/get-my-offer"
            style={{
              border: "1px solid #5aa6d1",
              color: "#2f7aa6",
              padding: "12px 28px",
              borderRadius: 999,
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            Get My Offer
          </Link>
        </div>
      </section>
      <Footer />
    </>
  );
}
