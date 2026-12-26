import Image from "next/image";
import Link from "next/link";
import Seo from "@/components/Seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogHero from "@/components/blog/BlogHero";
import { publishedPosts } from "@/lib/blogPosts";
import { breadcrumbSchema } from "@/lib/seo";

// Set these to a photo in /public to show it behind the blog page title.
const BLOG_HERO_IMAGE = "/blog-hero-door-wide.webp";
const BLOG_HERO_ALT = "A red front door with a hanging lantern";

export function getStaticProps() {
  return { props: { posts: publishedPosts } };
}

export default function BlogIndex({ posts }) {
  return (
    <>
      <Seo
        path="/blog"
        jsonLd={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
        title="Webhomes Blog | Guides for Selling Your House"
        description="Plain-language guides for homeowners thinking about selling: what selling as-is means, how a cash sale works and what to sort out first."
      />
      <Navbar />

      <BlogHero
        image={BLOG_HERO_IMAGE}
        alt={BLOG_HERO_ALT}
        title="Webhomes Blog"
        uppercase
        subtitle="Plain-language guides for homeowners thinking about selling."
      />

      <section style={{ backgroundColor: "#F0F0F0", padding: "clamp(32px, 5vw, 72px) clamp(20px, 6.5vw, 80px)" }}>
        <div
          style={{
            maxWidth: "1000px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "clamp(16px, 2vw, 28px)",
          }}
        >
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              style={{
                display: "block",
                backgroundColor: "#fff",
                borderRadius: 12,
                overflow: "hidden",
                textDecoration: "none",
                borderTop: "3px solid #5aa6d1",
              }}
            >
              {post.image && (
                <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 10" }}>
                  <Image
                    src={post.image}
                    alt={post.imageAlt || ""}
                    fill
                    sizes="(max-width: 700px) 100vw, 330px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
              )}
              <div style={{ padding: "clamp(20px, 3vw, 32px)" }}>
              <p style={{ color: "#5aa6d1", fontSize: 13, fontWeight: 600, margin: "0 0 8px" }}>{post.readTime}</p>
              <h2 style={{ color: "#183961", fontWeight: 700, fontSize: "clamp(18px, 1.8vw, 22px)", lineHeight: 1.3, margin: "0 0 10px" }}>
                {post.title}
              </h2>
              <p style={{ color: "#555", fontSize: "clamp(13px, 1.1vw, 15px)", lineHeight: 1.7, margin: "0 0 14px" }}>
                {post.description}
              </p>
              <span style={{ color: "#5aa6d1", fontWeight: 600, fontSize: 14 }}>Read article &rarr;</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
