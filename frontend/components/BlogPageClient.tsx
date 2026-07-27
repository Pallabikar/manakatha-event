"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Clock, ArrowRight, Search, Calendar } from "lucide-react";
import { blogPosts, blogCategories, BlogPost } from "@/content/blog";

function FeaturedCard({ post, index }: { post: BlogPost; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.33, 1, 0.68, 1] }}
      className="group"
    >
      <Link href={`/blog/${post.slug}`} className="block" id={`featured-post-${post.slug}`}>
        <div className="relative aspect-[16/10] rounded-card overflow-hidden mb-6">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          <div className="absolute top-4 left-4">
            <span className="inline-block bg-secondary text-foreground text-caption font-medium px-3 py-1.5 rounded-full uppercase tracking-wider">
              {post.category}
            </span>
          </div>
          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="text-h4 md:text-h3 font-serif text-white leading-tight mb-2">
              {post.title}
            </h3>
            <div className="flex items-center gap-4 text-white/80 text-caption">
              <span className="flex items-center gap-1.5">
                <Calendar size={12} />
                {new Date(post.date).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={12} />
                {post.readTime}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

function BlogCard({ post, index }: { post: BlogPost; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.33, 1, 0.68, 1] }}
      className="group"
    >
      <Link href={`/blog/${post.slug}`} className="block" id={`blog-post-${post.slug}`}>
        <div className="relative aspect-[4/3] rounded-card overflow-hidden mb-5">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="absolute top-3 left-3">
            <span className="inline-block bg-white/90 backdrop-blur-sm text-foreground text-caption font-medium px-2.5 py-1 rounded-full uppercase tracking-wider">
              {post.category}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 text-caption text-muted/60 mb-3">
          <span className="flex items-center gap-1.5">
            <Calendar size={12} />
            {new Date(post.date).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </span>
          <span className="w-1 h-1 rounded-full bg-muted/30" />
          <span className="flex items-center gap-1.5">
            <Clock size={12} />
            {post.readTime}
          </span>
        </div>

        <h3 className="text-h5 font-serif text-foreground mb-2 group-hover:text-primary transition-colors duration-300 leading-snug">
          {post.title}
        </h3>

        <p className="text-small text-muted/70 leading-relaxed mb-4 line-clamp-2">
          {post.excerpt}
        </p>

        <span className="inline-flex items-center gap-2 text-caption font-medium text-primary uppercase tracking-widest group-hover:gap-3 transition-all duration-300">
          Read Article
          <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </Link>
    </motion.article>
  );
}

export default function BlogPageClient() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const featuredPosts = blogPosts.filter((p) => p.featured);

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = activeCategory === "All" || post.category === activeCategory;
    const matchesSearch =
      searchQuery === "" ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const nonFeaturedPosts = filteredPosts.filter((p) => !p.featured || activeCategory !== "All");

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-primary overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-secondary blur-[120px]" />
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-secondary blur-[150px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
            className="text-center"
          >
            <span className="inline-block text-secondary text-caption uppercase tracking-[0.25em] font-medium mb-4">
              Stories & Insights
            </span>
            <h1 className="text-h2 md:text-h1 font-serif text-white mb-6 max-w-3xl mx-auto">
              The Wedding Journal
            </h1>
            <p className="text-body md:text-h5 text-white/70 font-sans max-w-2xl mx-auto leading-relaxed">
              Inspiration, advice, and behind-the-scenes stories from the world of luxury destination weddings.
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.33, 1, 0.68, 1] }}
            className="max-w-xl mx-auto mt-10"
          >
            <div className="relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                id="blog-search"
                className="w-full pl-12 pr-4 py-3.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-button text-white placeholder:text-white/40 focus:outline-none focus:border-secondary/60 focus:bg-white/15 transition-all duration-300 text-body"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="border-b border-secondary/15 bg-background sticky top-[72px] z-30">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center gap-1 overflow-x-auto hide-scrollbar py-4">
            {blogCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                id={`category-${category.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                className={`relative px-4 py-2 text-small font-medium whitespace-nowrap rounded-button transition-all duration-300 ${
                  activeCategory === category
                    ? "text-white bg-primary"
                    : "text-muted/60 hover:text-foreground hover:bg-secondary/10"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Posts — only when showing "All" and no search query */}
      {activeCategory === "All" && searchQuery === "" && (
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-caption uppercase tracking-[0.2em] text-primary font-medium mb-3 block">
                Featured Stories
              </span>
              <h2 className="text-h3 md:text-h2 font-serif text-foreground mb-10">
                Editor&apos;s Picks
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredPosts.map((post, idx) => (
                <FeaturedCard key={post.slug} post={post} index={idx} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Posts Grid */}
      <section className={`py-16 md:py-24 ${activeCategory === "All" && searchQuery === "" ? "bg-secondary/5 border-t border-secondary/10" : "bg-background"}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-h3 font-serif text-foreground">
                {activeCategory === "All" ? "All Articles" : activeCategory}
              </h2>
              <p className="text-small text-muted/60 mt-1">
                {filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"} found
              </p>
            </div>
          </div>

          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {(activeCategory === "All" && searchQuery === "" ? nonFeaturedPosts : filteredPosts).map((post, idx) => (
                <BlogCard key={post.slug} post={post} index={idx} />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-h4 font-serif text-muted/40 mb-4">No articles found</p>
              <p className="text-body text-muted/50">
                Try adjusting your search or browse a different category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 md:py-28 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-secondary blur-[200px]" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-secondary text-caption uppercase tracking-[0.25em] font-medium mb-4 block">
              Stay Inspired
            </span>
            <h2 className="text-h3 md:text-h2 font-serif text-white mb-4">
              Stories Delivered to Your Inbox
            </h2>
            <p className="text-body text-white/60 mb-8 max-w-lg mx-auto">
              Get curated wedding inspiration, planning tips, and exclusive behind-the-scenes stories every month.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email address"
                id="newsletter-email"
                className="flex-1 px-5 py-3.5 bg-white/10 border border-white/20 rounded-button text-white placeholder:text-white/40 focus:outline-none focus:border-secondary/60 transition-colors text-body"
              />
              <button
                type="submit"
                id="newsletter-subscribe"
                className="px-8 py-3.5 bg-secondary text-foreground font-medium rounded-button hover:bg-secondary/90 transition-colors text-body whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
            <p className="text-caption text-white/30 mt-4">
              No spam, ever. Unsubscribe anytime.
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
