import BlogArticle from "@/components/blog/BlogArticle";
import { blogPosts } from "@/lib/blogPosts";

export function getStaticPaths() {
  return {
    paths: Object.keys(blogPosts).map((slug) => ({ params: { slug } })),
    fallback: false,
  };
}

export function getStaticProps({ params }) {
  return { props: { post: blogPosts[params.slug] } };
}

export default function BlogPostPage({ post }) {
  return <BlogArticle post={post} />;
}
