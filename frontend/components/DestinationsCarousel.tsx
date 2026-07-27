"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { destinations, Destination } from "@/content/destinations";
import { Container } from "@/components/ui/Container";

function DestinationCard({ destination, index }: { destination: Destination; index: number }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-100px" });

  return (
    <Link 
      href={`/destinations/${destination.slug}`}
      className="group relative flex-shrink-0 w-[85vw] sm:w-[60vw] md:w-[400px] h-[500px] md:h-[600px] snap-center rounded-card overflow-hidden"
      ref={cardRef}
    >
      {/* Curtain Reveal Overlay (Matches Phase 2 Hero) */}
      <motion.div
        className="absolute inset-0 z-20 bg-primary origin-bottom"
        initial={{ scaleY: 1 }}
        animate={isInView ? { scaleY: 0 } : { scaleY: 1 }}
        transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1], delay: (index % 3) * 0.1 }}
      />

      <div className="absolute inset-0 z-0">
        <Image
          src={destination.image}
          alt={`[PLACEHOLDER] ${destination.name}`}
          fill
          sizes="(max-width: 768px) 85vw, 400px"
          className="object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        {/* Gradient Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      </div>

      <div className="absolute inset-0 z-10 flex flex-col justify-end p-8 text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 + (index % 3) * 0.1 }}
        >
          <h3 className="font-serif text-h3 mb-2">{destination.name}</h3>
          <p className="text-small text-white/80 line-clamp-2">{destination.hook}</p>
        </motion.div>
      </div>
    </Link>
  );
}

export default function DestinationsCarousel() {
  return (
    <section id="next-section" className="py-section-lg bg-background overflow-hidden">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-small uppercase tracking-widest text-primary font-medium block mb-3">
              Destinations
            </span>
            <h2 className="text-h2 md:text-h1 font-serif text-foreground">
              Where will your<br/>story begin?
            </h2>
          </div>
          <Link 
            href="/destinations" 
            className="hidden md:inline-flex items-center gap-2 text-button font-medium text-primary hover:text-primary-hover transition-colors group"
          >
            Explore all destinations
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </Container>

      {/* Full bleed horizontal scroll container */}
      <div className="relative w-full">
        <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory px-6 md:px-12 pb-12 pt-4 hide-scrollbar">
          {destinations.map((dest, i) => (
            <DestinationCard key={dest.slug} destination={dest} index={i} />
          ))}
          
          {/* View All Card at the end */}
          <Link 
            href="/destinations"
            className="group relative flex-shrink-0 w-[85vw] sm:w-[60vw] md:w-[400px] h-[500px] md:h-[600px] snap-center rounded-card overflow-hidden bg-secondary flex flex-col items-center justify-center p-8 text-center transition-colors hover:bg-primary hover:text-white"
          >
            <h3 className="font-serif text-h3 mb-4 text-foreground group-hover:text-white">Discover More</h3>
            <p className="text-body text-foreground/70 group-hover:text-white/80 mb-8">
              Explore our full portfolio of exclusive wedding destinations.
            </p>
            <div className="inline-flex items-center gap-2 text-button font-medium">
              View All 
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </div>

      <Container className="md:hidden mt-4">
        <Link 
          href="/destinations" 
          className="inline-flex w-full items-center justify-center gap-2 rounded-button border-2 border-primary py-4 text-button font-medium text-primary hover:bg-primary hover:text-white transition-colors"
        >
          Explore all destinations
        </Link>
      </Container>
    </section>
  );
}
