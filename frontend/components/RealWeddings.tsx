"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight, MapPin, Users, Wallet } from "lucide-react";
import { realWeddings, WeddingCaseStudy } from "@/content/weddings";
import { Container } from "@/components/ui/Container";
import InquiryModal from "./InquiryModal";

function WeddingCard({ wedding, index, total, onInquire }: { wedding: WeddingCaseStudy; index: number; total: number; onInquire: () => void }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-100px" });

  // For real weddings, we assume there's a short looping video clip representing the moment
  const videoSrc = wedding.video || "/placeholder-video.mp4";

  return (
    <div 
      className="sticky top-24 md:top-32 w-full h-[600px] rounded-card overflow-hidden shadow-xl mb-24 border border-white/20"
      style={{
        zIndex: index,
        // Slight scale down for cards underneath to create a stacking effect
        transform: `scale(${1 - (total - index - 1) * 0.02})`,
        transformOrigin: "top center",
      }}
      ref={cardRef}
    >
      {/* Curtain Reveal Overlay */}
      <motion.div
        className="absolute inset-0 z-20 bg-primary origin-bottom"
        initial={{ scaleY: 1 }}
        animate={isInView ? { scaleY: 0 } : { scaleY: 1 }}
        transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
      />

      <div className="absolute inset-0 z-0 bg-muted">
        {/* Background Cinematic Video Loop */}
        <video
          src={videoSrc}
          poster={wedding.image}
          autoPlay
          muted
          loop
          playsInline
          className="object-cover w-full h-full"
        />
        
        {/* Gradient overlays for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />
      </div>

      <div className="absolute inset-0 z-10 p-8 md:p-12 flex flex-col justify-end text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p className="text-small text-primary uppercase tracking-widest font-bold mb-2">Case Study</p>
          <h3 className="font-serif text-h3 md:text-h2 mb-6 tracking-tight leading-none">{wedding.coupleNames}</h3>
          
          <div className="flex flex-wrap gap-4 md:gap-8 mb-8 pb-8 border-b border-white/20">
            <div>
              <p className="text-[10px] md:text-xs text-white/60 uppercase tracking-widest mb-1 flex items-center gap-1"><MapPin size={12} /> Location</p>
              <p className="text-body font-medium">{wedding.destination}</p>
            </div>
            <div>
              <p className="text-[10px] md:text-xs text-white/60 uppercase tracking-widest mb-1 flex items-center gap-1"><Users size={12} /> Guests</p>
              <p className="text-body font-medium">{wedding.guestCount}</p>
            </div>
            <div>
              <p className="text-[10px] md:text-xs text-white/60 uppercase tracking-widest mb-1 flex items-center gap-1"><Wallet size={12} /> Budget Bracket</p>
              <p className="text-body font-medium">{wedding.budgetBracket}</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              href={`/weddings/${wedding.slug}`}
              className="inline-flex items-center justify-center gap-2 rounded-button bg-primary px-8 py-4 text-button font-medium text-white hover:bg-primary-hover transition-colors group"
            >
              View Photos
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <button
              onClick={onInquire}
              className="inline-flex items-center justify-center gap-2 rounded-button bg-white/10 backdrop-blur-sm border border-white/30 px-8 py-4 text-button font-medium text-white hover:bg-white/20 transition-colors"
            >
              Plan something similar
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function RealWeddings() {
  const [inquiryModalOpen, setInquiryModalOpen] = React.useState(false);

  return (
    <>
    <section className="py-section-lg bg-background relative overflow-hidden">
      <Container>
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6 relative z-10">
          <div>
            <span className="text-small uppercase tracking-widest text-primary font-medium block mb-3">
              Real Weddings
            </span>
            <h2 className="text-h2 md:text-h1 font-serif text-foreground tracking-tight">
              A Glimpse into Perfection
            </h2>
          </div>
          <Link 
            href="/weddings" 
            className="hidden md:inline-flex items-center gap-2 text-button font-medium text-primary hover:text-primary-hover transition-colors group"
          >
            View all stories
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Stacking Cards Container */}
        <div className="relative pb-12">
          {realWeddings.map((wedding, i) => (
            <WeddingCard 
              key={wedding.slug} 
              wedding={wedding} 
              index={i} 
              total={realWeddings.length} 
              onInquire={() => setInquiryModalOpen(true)}
            />
          ))}
        </div>
        
        <div className="md:hidden mt-8 text-center relative z-10">
          <Link 
            href="/weddings" 
            className="inline-flex items-center gap-2 rounded-button border-2 border-primary px-8 py-4 text-button font-medium text-primary hover:bg-primary hover:text-white transition-colors"
          >
            View all stories
          </Link>
        </div>
      </Container>
    </section>
    
    <InquiryModal 
      isOpen={inquiryModalOpen} 
      onClose={() => setInquiryModalOpen(false)} 
    />
    </>
  );
}
