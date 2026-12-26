import Link from "next/link";
import Seo from "@/components/Seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogHero from "@/components/blog/BlogHero";
import { SITE_URL, SITE_NAME } from "@/lib/seo";

const body = {
  color: "#333",
  fontSize: "clamp(15px, 1.3vw, 17px)",
  lineHeight: 1.9,
  margin: "0 0 16px",
};

const h2 = {
  color: "#183961",
  fontWeight: "800",
  fontSize: "clamp(21px, 2.6vw, 30px)",
  margin: "40px 0 12px",
  lineHeight: 1.25,
};

function formatDate(iso) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogArticle({ post }) {
  return (
    <>
      <Seo
        path={`/blog/${post.slug}`}
        title={`${post.title} | Webhomes`}
        description={post.description}
        noindex={post.preview}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.description,
          datePublished: post.published,
          mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
          author: { "@type": "Organization", name: SITE_NAME },
          publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        }}
      />
      <Navbar />

      <BlogHero
        image={post.image}
        alt={post.imageAlt}
        eyebrow="Webhomes Blog"
        title={post.title}
        meta={`${formatDate(post.published)} · ${post.readTime}`}
      />

      <article style={{ backgroundColor: "#fff", padding: "clamp(32px, 5vw, 64px) clamp(20px, 6.5vw, 40px)" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto" }}>
          <p style={{ ...body, fontSize: "clamp(16px, 1.5vw, 19px)", color: "#183961" }}>{post.intro}</p>

          {post.sections.map((s) => (
            <section key={s.heading}>
              <h2 style={h2}>{s.heading}</h2>
              {s.paragraphs &&
                s.paragraphs.map((p) => (
                  <p key={p} style={body}>
                    {p}
                  </p>
                ))}
              {s.list && (
                <ul style={{ ...body, paddingLeft: 22, listStyleType: "disc" }}>
                  {s.list.map((item) => (
                    <li key={item} style={{ marginBottom: 6 }}>
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div
            style={{
              marginTop: 48,
              backgroundColor: "#F0F0F0",
              borderRadius: 12,
              padding: "clamp(24px, 4vw, 40px)",
              textAlign: "center",
            }}
          >
            <p style={{ color: "#183961", fontWeight: 700, fontSize: "clamp(17px, 1.8vw, 21px)", margin: "0 0 16px" }}>
              {post.cta.text}
            </p>
            <Link href={post.cta.href} className="offer-btn offer-btn-blue">
              {post.cta.label}
            </Link>
          </div>
        </div>
      </article>

      <Footer />
    </>
  );
}
