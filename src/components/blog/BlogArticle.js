import Link from "next/link";
import Seo from "@/components/Seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogHero from "@/components/blog/BlogHero";
import { publishedPosts } from "@/lib/blogPosts";
import { SITE_URL, SITE_NAME, breadcrumbSchema } from "@/lib/seo";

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
  // Two other articles to link to, so every article is linked from several pages.
  const index = publishedPosts.findIndex((p) => p.slug === post.slug);
  const related = publishedPosts.length > 1
    ? [1, 2]
        .map((step) => publishedPosts[(Math.max(index, 0) + step) % publishedPosts.length])
        .filter((p, i, arr) => p.slug !== post.slug && arr.findIndex((x) => x.slug === p.slug) === i)
    : [];

  return (
    <>
      <Seo
        path={`/blog/${post.slug}`}
        title={post.title}
        description={post.description}
        noindex={post.preview}
        jsonLd={[
          {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.description,
          datePublished: post.published,
          mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
          author: { "@type": "Organization", name: SITE_NAME },
          publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ]}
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

          {related.length > 0 && (
            <nav aria-label="More articles" style={{ marginTop: 48 }}>
              <h2 style={h2}>Keep reading</h2>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 12 }}>
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/blog/${r.slug}`} style={{ color: "#183961", fontWeight: 700, fontSize: "clamp(16px, 1.5vw, 19px)", textDecoration: "none" }}>
                      {r.title} &rarr;
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </article>

      <Footer />
    </>
  );
}
