"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface StyleCategory {
  name: string;
  queryParam: string;
  description: string;
  destinations: string;
  image: string;
  palette: string;
}

const styles: StyleCategory[] = [
  {
    name: "Royal Traditional",
    queryParam: "Heritage",
    palette: "Color Palette: Rich reds, golds, ivory, deep maroon",
    description: "Opulent fabrics, ornate detailing, and heritage-inspired elements create timeless magnificence. Perfect for those who want to honor tradition with regal splendor.",
    destinations: "Udaipur, Jaipur, Hyderabad",
    image: "/placeholder-hero.jpg"
  },
  {
    name: "Minimal Modern",
    queryParam: "Modern",
    palette: "Color Palette: Whites, soft grays, metallics, sage green",
    description: "Clean lines, sophisticated restraint, and contemporary elegance. This style celebrates simplicity and allows your love story to take center stage.",
    destinations: "Hyderabad, Dubai, Goa",
    image: "/placeholder-hero-2.jpg"
  },
  {
    name: "Boho Chic",
    queryParam: "Boho",
    palette: "Color Palette: Terracotta, dusty rose, cream, olive",
    description: "Organic textures, natural elements, and relaxed romance create an effortlessly stylish atmosphere. Ideal for free spirited couples seeking laid back luxury.",
    destinations: "Goa, Bali, Mahabalipuram",
    image: "/placeholder-hero-3.jpg"
  },
  {
    name: "Beach & Tropical",
    queryParam: "Beach",
    palette: "Color Palette: Turquoise, coral, sandy beige, seafoam",
    description: "Coastal elegance meets tropical paradise. Light fabrics, natural wood, and ocean-inspired details create breezy sophistication for destination celebrations.",
    destinations: "Goa, Kochi, Bali",
    image: "/placeholder-hero-4.jpg"
  }
];

function StyleCard({ styleObj, index }: { styleObj: StyleCategory; index: number }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-100px" });

  return (
    <Link 
      href={`/destinations?style=${styleObj.queryParam}`}
      className="group relative flex flex-col w-full h-[500px] md:h-[600px] rounded-card overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-secondary/20"
      ref={cardRef}
    >
      {/* Curtain Reveal Overlay (Signature Transition) */}
      <motion.div
        className="absolute inset-0 z-20 bg-primary origin-bottom"
        initial={{ scaleY: 1 }}
        animate={isInView ? { scaleY: 0 } : { scaleY: 1 }}
        transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1], delay: (index % 2) * 0.1 }}
      />

      <div className="absolute inset-0 z-0">
        <Image
          src={styleObj.image}
          alt={styleObj.name}
          fill
          sizes="100vw"
          className="object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        {/* Gradient Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/30" />
      </div>

      <div className="absolute inset-0 z-10 p-8 md:p-12 flex flex-col justify-end text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 + (index % 2) * 0.1 }}
        >
          <div className="mb-4 flex flex-col gap-1">
            <span className="text-caption uppercase tracking-widest text-secondary font-medium">
              Popular in: {styleObj.destinations}
            </span>
            <span className="text-caption uppercase tracking-widest text-white/60 font-medium font-sans">
              {styleObj.palette}
            </span>
          </div>
          
          <h2 className="font-serif text-h2 mb-4">{styleObj.name}</h2>
          
          <p className="text-body text-white/80 line-clamp-3 mb-8 max-w-2xl">
            {styleObj.description}
          </p>

          <div className="inline-flex items-center gap-2 text-button font-medium text-white group-hover:text-secondary transition-colors">
            Explore {styleObj.name} Destinations
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </motion.div>
      </div>
    </Link>
  );
}

export default function WeddingStylesList() {
  return (
    <div className="grid grid-cols-1 gap-12 md:gap-16">
      {styles.map((styleObj, i) => (
        <StyleCard key={styleObj.queryParam} styleObj={styleObj} index={i} />
      ))}
    </div>
  );
}
