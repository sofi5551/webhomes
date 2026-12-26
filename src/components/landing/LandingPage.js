import Image from "next/image";
import Link from "next/link";
import Seo from "@/components/Seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { breadcrumbSchema } from "@/lib/seo";

const wrap = {
  maxWidth: "900px",
  margin: "0 auto",
  padding: "0 clamp(20px, 6.5vw, 40px)",
};

const h2 = {
  color: "#183961",
  fontWeight: "800",
  fontSize: "clamp(22px, 3vw, 34px)",
  margin: "0 0 12px",
  lineHeight: 1.2,
};

const body = {
  color: "#333",
  fontSize: "clamp(14px, 1.2vw, 16px)",
  lineHeight: 1.85,
  margin: 0,
};

export default function LandingPage({ page }) {
  return (
    <>
      <Seo
        path={page.path}
        title={page.title}
        description={page.description}
        noindex={page.preview}
        jsonLd={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: page.crumb, path: page.path },
        ])}
      />
      <Navbar />

      {/* Hero — same pattern as the Buyers List hero */}
      <section style={{ position: "relative", height: "clamp(240px, 38vw, 420px)", overflow: "hidden" }}>
        <Image
          src={page.image}
          alt={page.imageAlt || ""}
          fill
          priority
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
        <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(15, 30, 55, 0.5)", zIndex: 1 }} />
        <div
          style={{
            position: "relative",
            zIndex: 2,
            height: "100%",
            display: "flex",
            alignItems: "center",
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 clamp(20px, 6.5vw, 80px)",
          }}
        >
          <h1
            style={{
              color: "#ffffff",
              fontWeight: "800",
              fontSize: "clamp(24px, 3.8vw, 48px)",
              letterSpacing: "1px",
              margin: 0,
              textShadow: "0 2px 12px rgba(0,0,0,0.4)",
              maxWidth: "800px",
            }}
          >
            {page.h1}
          </h1>
        </div>
      </section>

      {/* Intro */}
      <section style={{ padding: "clamp(40px, 6vw, 72px) 0 clamp(24px, 4vw, 40px)", backgroundColor: "#ffffff" }}>
        <div style={wrap}>
          <p style={{ ...body, fontSize: "clamp(15px, 1.4vw, 18px)" }}>{page.intro}</p>
          <div style={{ marginTop: 28 }}>
            <Link href="/get-my-offer#offer-form" className="offer-btn offer-btn-blue">
              Get My Offer
            </Link>
          </div>
        </div>
      </section>

      {/* Extra sections */}
      {page.sections.map((s) => (
        <section key={s.heading} style={{ padding: "clamp(24px, 4vw, 40px) 0", backgroundColor: "#ffffff" }}>
          <div style={wrap}>
            <h2 style={h2}>{s.heading}</h2>
            <div style={{ width: 60, height: 3, backgroundColor: "#5aa6d1", margin: "0 0 20px" }} />
            {s.text && <p style={body}>{s.text}</p>}
            {s.list && (
              <ul style={{ ...body, paddingLeft: 22, margin: 0 }}>
                {s.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}

      {/* Steps */}
      <section style={{ padding: "clamp(40px, 6vw, 72px) 0", backgroundColor: "#F0F0F0" }}>
        <div style={wrap}>
          <h2 style={{ ...h2, textAlign: "center" }}>{page.stepsHeading}</h2>
          <div style={{ width: 60, height: 3, backgroundColor: "#5aa6d1", margin: "0 auto 32px" }} />
          <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 16 }}>
            {page.steps.map((step, i) => (
              <li
                key={step.title}
                style={{
                  display: "flex",
                  gap: 16,
                  alignItems: "flex-start",
                  backgroundColor: "#ffffff",
                  borderRadius: 12,
                  padding: "20px 24px",
                  boxShadow: "0 4px 24px rgba(24, 57, 97, 0.07)",
                }}
              >
                <span
                  style={{
                    flexShrink: 0,
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    backgroundColor: "#5aa6d1",
                    color: "#fff",
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {i + 1}
                </span>
                <div>
                  <h3 style={{ color: "#183961", fontSize: "clamp(16px, 1.5vw, 19px)", margin: "0 0 4px", fontWeight: 700 }}>
                    {step.title}
                  </h3>
                  <p style={{ ...body, fontSize: "clamp(13px, 1.1vw, 15px)" }}>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "clamp(40px, 6vw, 72px) 0", backgroundColor: "#ffffff" }}>
        <div style={wrap}>
          <h2 style={h2}>Questions</h2>
          <div style={{ width: 60, height: 3, backgroundColor: "#5aa6d1", margin: "0 0 24px" }} />
          {page.faq.map((f) => (
            <div key={f.q} style={{ marginBottom: 20 }}>
              <h3 style={{ color: "#183961", fontSize: "clamp(16px, 1.5vw, 19px)", margin: "0 0 4px", fontWeight: 700 }}>
                {f.q}
              </h3>
              <p style={body}>{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "clamp(40px, 6vw, 72px) 20px", backgroundColor: "#F0F0F0", textAlign: "center" }}>
        <h2 style={h2}>No Pressure. No Obligation.</h2>
        <div style={{ width: 60, height: 3, backgroundColor: "#5aa6d1", margin: "16px auto 24px" }} />
        <div className="offer-cta-actions">
          <Link href="/get-my-offer#offer-form" className="offer-btn offer-btn-blue">Get My Offer</Link>
          <a href="tel:5733129899" className="offer-btn offer-btn-navy">Call (573) 312-9899</a>
        </div>
      </section>

      <Footer />
    </>
  );
}
