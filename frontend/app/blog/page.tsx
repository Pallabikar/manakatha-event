import { Metadata } from "next";
import BlogPageClient from "@/components/BlogPageClient";

export const metadata: Metadata = {
  title: "Blog | Wedding Journal",
  description:
    "Discover wedding planning tips, destination guides, décor trends, and real wedding stories from Manakatha Events — your trusted luxury wedding planners.",
  openGraph: {
    title: "The Wedding Journal | Manakatha Events Blog",
    description:
      "Inspiration, advice, and behind-the-scenes stories from the world of luxury destination weddings.",
    type: "website",
  },
};

export default function BlogPage() {
  return <BlogPageClient />;
}
