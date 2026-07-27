"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import {
  Clock,
  Calendar,
  ArrowLeft,
  ArrowRight,
  ChevronUp,
  Share2,
  Tag,
} from "lucide-react";
import { BlogPost } from "@/content/blog";

function ProgressBar() {
  const { scrollYProgress } = useScroll();
  const width = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] bg-secondary z-[60] origin-left"
      style={{ width }}
    />
  );
}

function RelatedCard({ post, index }: { post: BlogPost; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group"
    >
      <Link href={`/blog/${post.slug}`} className="block" id={`related-post-${post.slug}`}>
        <div className="relative aspect-[4/3] rounded-card overflow-hidden mb-4">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>
        <span className="text-caption text-primary uppercase tracking-widest font-medium">
          {post.category}
        </span>
        <h4 className="text-h5 font-serif text-foreground mt-2 group-hover:text-primary transition-colors duration-300 leading-snug">
          {post.title}
        </h4>
        <div className="flex items-center gap-3 text-caption text-muted/50 mt-2">
          <span>{post.readTime}</span>
        </div>
      </Link>
    </motion.article>
  );
}

// Simple markdown-to-JSX renderer for blog content
function renderContent(content: string) {
  const lines = content.trim().split("\n");
  const elements: React.ReactNode[] = [];
  let currentList: string[] = [];
  let key = 0;

  const flushList = () => {
    if (currentList.length > 0) {
      elements.push(
        <ul key={key++} className="list-disc list-inside space-y-2 mb-8 text-body text-muted/80 leading-relaxed pl-4">
          {currentList.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
      currentList = [];
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.startsWith("### ")) {
      flushList();
      elements.push(
        <h4 key={key++} className="text-h5 font-serif text-foreground mt-10 mb-4">
          {line.replace("### ", "")}
        </h4>
      );
    } else if (line.startsWith("## ")) {
      flushList();
      elements.push(
        <h3 key={key++} className="text-h4 font-serif text-foreground mt-12 mb-4 pb-3 border-b border-secondary/20">
          {line.replace("## ", "")}
        </h3>
      );
    } else if (line.startsWith("- ")) {
      currentList.push(line.replace("- ", ""));
    } else if (line.startsWith("**") && line.endsWith("**")) {
      flushList();
      elements.push(
        <p key={key++} className="text-body font-semibold text-foreground mb-3">
          {line.replace(/\*\*/g, "")}
        </p>
      );
    } else if (line.startsWith("*") && line.endsWith("*")) {
      flushList();
      elements.push(
        <blockquote key={key++} className="border-l-4 border-secondary pl-6 py-2 my-8 italic text-h5 font-serif text-muted/70">
          {line.replace(/\*/g, "")}
        </blockquote>
      );
    } else if (line.match(/^\*\*[^*]+\*\*/)) {
      flushList();
      // Line starts with bold text followed by more content
      const boldMatch = line.match(/^\*\*([^*]+)\*\*\s*(.*)/);
      if (boldMatch) {
        elements.push(
          <p key={key++} className="text-body text-muted/80 leading-relaxed mb-2">
            <strong className="text-foreground">{boldMatch[1]}</strong>{" "}
            {boldMatch[2]}
          </p>
        );
      }
    } else if (line.trim() === "") {
      flushList();
    } else {
      flushList();
      elements.push(
        <p key={key++} className="text-body text-muted/80 leading-relaxed mb-6">
          {line}
        </p>
      );
    }
  }

  flushList();
  return elements;
}

export default function BlogPostClient({
  post,
  relatedPosts,
}: {
  post: BlogPost;
  relatedPosts: BlogPost[];
}) {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: post.title,
        text: post.excerpt,
        url: window.location.href,
      });
    } else {
      await navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <>
      <ProgressBar />

      {/* Hero */}
      <section ref={heroRef} className="relative h-[70svh] md:h-[85svh] w-full overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: heroY }}>
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
        </motion.div>

        <motion.div
          className="relative z-10 flex h-full flex-col justify-end px-6 md:px-12 pb-16 md:pb-20 max-w-4xl mx-auto"
          style={{ opacity: heroOpacity }}
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.33, 1, 0.68, 1] }}
          >
            <span className="inline-block bg-secondary text-foreground text-caption font-medium px-3 py-1.5 rounded-full uppercase tracking-wider mb-5">
              {post.category}
            </span>
            <h1 className="text-h3 md:text-h1 font-serif text-white leading-tight mb-5 max-w-3xl">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 md:gap-6 text-white/70 text-small">
              <span className="font-medium text-white">{post.author}</span>
              <span className="w-1 h-1 rounded-full bg-white/40" />
              <span className="flex items-center gap-1.5">
                <Calendar size={14} />
                {new Date(post.date).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
              <span className="w-1 h-1 rounded-full bg-white/40" />
              <span className="flex items-center gap-1.5">
                <Clock size={14} />
                {post.readTime}
              </span>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Article Content */}
      <article className="bg-background">
        <div className="max-w-3xl mx-auto px-6 md:px-12 py-16 md:py-24">
          {/* Back & Share row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center justify-between mb-12"
          >
            <Link
              href="/blog"
              id="back-to-blog"
              className="inline-flex items-center gap-2 text-small font-medium text-primary hover:gap-3 transition-all duration-300"
            >
              <ArrowLeft size={16} />
              Back to Journal
            </Link>
            <button
              onClick={handleShare}
              id="share-post"
              className="inline-flex items-center gap-2 text-small font-medium text-muted/60 hover:text-primary transition-colors"
            >
              <Share2 size={16} />
              Share
            </button>
          </motion.div>

          {/* Excerpt */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-h5 md:text-h4 font-serif text-foreground leading-relaxed mb-12 text-balance"
          >
            {post.excerpt}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="w-16 h-[2px] bg-secondary mb-12"
          />

          {/* Body Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="prose-manakatha"
          >
            {renderContent(post.content)}
          </motion.div>

          {/* Tags */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-16 pt-8 border-t border-secondary/15"
          >
            <div className="flex items-center gap-3 flex-wrap">
              <Tag size={16} className="text-muted/40" />
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-caption bg-secondary/10 text-muted/70 px-3 py-1.5 rounded-full border border-secondary/15 capitalize"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Author Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-12 p-8 bg-primary/5 border border-primary/10 rounded-card"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-white font-serif text-h5">
                {post.author.charAt(0)}
              </div>
              <div>
                <p className="font-medium text-foreground">{post.author}</p>
                <p className="text-small text-muted/60">{post.authorRole}</p>
              </div>
            </div>
            <p className="text-small text-muted/70 mt-4 leading-relaxed">
              Crafting unforgettable celebrations across India&apos;s most stunning destinations.
              Follow our journey on{" "}
              <a
                href="https://instagram.com/manakatha_events"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline underline-offset-2 hover:text-secondary transition-colors"
              >
                Instagram
              </a>
              .
            </p>
          </motion.div>
        </div>
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-20 md:py-28 bg-secondary/5 border-t border-secondary/10">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="flex items-center justify-between mb-10">
              <div>
                <span className="text-caption uppercase tracking-[0.2em] text-primary font-medium mb-3 block">
                  Keep Reading
                </span>
                <h2 className="text-h3 font-serif text-foreground">
                  You Might Also Love
                </h2>
              </div>
              <Link
                href="/blog"
                id="view-all-posts"
                className="hidden md:inline-flex items-center gap-2 text-small font-medium text-primary hover:gap-3 transition-all duration-300"
              >
                View All
                <ArrowRight size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedPosts.map((relPost, idx) => (
                <RelatedCard key={relPost.slug} post={relPost} index={idx} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-secondary blur-[160px]" />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-12 text-center">
          <h2 className="text-h3 md:text-h2 font-serif text-white mb-4">
            Ready to Begin Your Story?
          </h2>
          <p className="text-body text-white/60 mb-8">
            Let&apos;s create a celebration as unique as your love.
          </p>
          <Link
            href="/#inquiry"
            id="cta-start-story"
            className="inline-flex items-center gap-2 px-8 py-4 bg-secondary text-foreground font-medium rounded-button hover:bg-secondary/90 transition-colors text-body"
          >
            Start Your Story
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
