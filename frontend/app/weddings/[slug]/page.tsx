"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, MapPin, Users, Wallet } from "lucide-react";
import Link from "next/link";
import { realWeddings } from "@/content/weddings";
import { Container } from "@/components/ui/Container";

// Available placeholders
const placeholders = [
  "/placeholder-hero-2.jpg",
  "/placeholder-hero-3.jpg",
  "/placeholder-hero-4.jpg",
  "/placeholder-hero-5.jpg",
  "/placeholder-hero-6.jpg",
  "/placeholder-hero-7.jpg",
];

export default function WeddingGalleryPage() {
  const params = useParams();
  const slug = params.slug as string;
  
  const wedding = realWeddings.find(w => w.slug === slug) || realWeddings[0];

  // Deterministically generate 50 images so there's no hydration mismatch
  const galleryImages = useMemo(() => {
    return Array.from({ length: 50 }).map((_, i) => {
      // Pick a deterministic placeholder image based on index
      const src = placeholders[i % placeholders.length];
      
      // Determine height class for Masonry effect deterministically
      const heightType = i % 5;
      let heightClass = "h-64"; // default
      if (heightType === 0) heightClass = "h-96";
      if (heightType === 2) heightClass = "h-72";
      if (heightType === 3) heightClass = "h-[450px]";
      if (heightType === 4) heightClass = "h-80";

      return {
        id: i,
        src,
        heightClass
      };
    });
  }, []);

  return (
    <main className="min-h-screen bg-background pt-24 pb-section-lg">
      <Container>
        {/* Navigation & Header */}
        <div className="mb-12">
          <Link href="/#real-weddings" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8">
            <ArrowLeft size={20} />
            Back to Home
          </Link>

          <div className="max-w-4xl">
            <p className="text-small text-primary uppercase tracking-widest font-bold mb-3">Case Study Gallery</p>
            <h1 className="font-serif text-h2 md:text-h1 tracking-tight mb-8">
              {wedding.coupleNames}
            </h1>
            
            <div className="flex flex-wrap gap-4 md:gap-8 p-6 bg-secondary/5 rounded-card border border-secondary/10">
              <div>
                <p className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-widest mb-1 flex items-center gap-1"><MapPin size={12} /> Location</p>
                <p className="text-body font-medium text-foreground">{wedding.destination}</p>
              </div>
              <div>
                <p className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-widest mb-1 flex items-center gap-1"><Users size={12} /> Guests</p>
                <p className="text-body font-medium text-foreground">{wedding.guestCount}</p>
              </div>
              <div>
                <p className="text-[10px] md:text-xs text-muted-foreground uppercase tracking-widest mb-1 flex items-center gap-1"><Wallet size={12} /> Budget Bracket</p>
                <p className="text-body font-medium text-foreground">{wedding.budgetBracket}</p>
              </div>
            </div>
          </div>
        </div>

        {/* 50-Image CSS Columns Masonry Gallery */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryImages.map((img, i) => (
            <motion.div
              key={img.id}
              className={`relative w-full rounded-card overflow-hidden break-inside-avoid shadow-sm ${img.heightClass}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
            >
              <Image 
                src={img.src}
                alt={`Wedding moment ${i + 1}`}
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              {/* Subtle hover overlay */}
              <div className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-colors duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </div>
        
        {/* End of gallery CTA */}
        <div className="mt-24 text-center">
          <h2 className="font-serif text-h3 mb-6">Inspired by this story?</h2>
          <Link href="/about#inquiry" className="inline-flex items-center justify-center gap-2 rounded-button bg-primary px-8 py-4 text-button font-medium text-white hover:bg-primary-hover transition-colors">
            Start planning yours
          </Link>
        </div>
      </Container>
    </main>
  );
}
