"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

const chapters = [
  {
    id: "destinations",
    chapter: "Chapter I",
    title: "Where will your story begin?",
    subtitle: "The Destinations",
    description: "Before you pinpoint a location on the map, you envision a feeling. From royal palaces to serene beachfronts, explore our handpicked locations and discover where your forever begins.",
    href: "/destinations",
    image: "/placeholder-hero-2.jpg",
    video: "/placeholder-video.mp4"
  },
  {
    id: "venues",
    chapter: "Chapter II",
    title: "The canvas for your masterpiece.",
    subtitle: "Curated Venues",
    description: "Our exclusive portfolio features only the most spectacular properties. Whether you dream of a regal palace or a cliffside sanctuary, discover the ultimate setting for your celebration.",
    href: "/venues",
    image: "/placeholder-hero-3.jpg",
    video: "/placeholder-video.mp4"
  },
  {
    id: "styles",
    chapter: "Chapter III",
    title: "The vibe defines the destination.",
    subtitle: "Wedding Styles",
    description: "Do you see yourselves exchanging vows barefoot on golden sands, or amidst the majestic pillars of a centuries-old royal palace? Explore our curated genres of celebration.",
    href: "/wedding-styles",
    image: "/placeholder-hero-4.jpg",
    video: "/placeholder-video.mp4"
  },
  {
    id: "vendors",
    chapter: "Chapter IV",
    title: "The artisans behind the magic.",
    subtitle: "Vendor Network",
    description: "A masterpiece requires masters. Discover our curated network of India's finest decorators, photographers, caterers, and entertainers who bring extraordinary visions to life.",
    href: "/vendors",
    image: "/placeholder-hero-5.jpg",
    video: "/placeholder-video.mp4"
  },
  {
    id: "services",
    chapter: "Chapter V",
    title: "How we translate your vision.",
    subtitle: "Our Services",
    description: "From the initial concept design to the final sparkler send-off, we handle every intricate detail. Discover our comprehensive approach to luxury event orchestration.",
    href: "/services",
    image: "/placeholder-hero-6.jpg",
    video: "/placeholder-video.mp4"
  },
  {
    id: "about",
    chapter: "Chapter VI",
    title: "Our legacy of elegance.",
    subtitle: "About Us",
    description: "Founded on the belief that every couple deserves a wedding as unique as their love story. Meet the team that crafts unforgettable destination experiences.",
    href: "/about",
    image: "/placeholder-hero-7.jpg",
    video: "/placeholder-video.mp4"
  }
];

// Per-chapter image animation configurations
const imageEffects = [
  // Chapter I — Slide Up
  {
    overlay: { initial: { y: 0 }, animate: { y: "-100%" }, transition: { duration: 1.4, ease: [0.77, 0, 0.175, 1], delay: 0.1 } },
    image:   { initial: { y: "20%", scale: 1.05 }, animate: { y: "0%", scale: 1 }, transition: { duration: 1.6, ease: [0.33, 1, 0.68, 1], delay: 0.3 } },
    overlayClass: "bg-primary",
    useClipOnImage: false,
  },
  // Chapter II — Fade In
  {
    overlay: { initial: { opacity: 1 }, animate: { opacity: 0 }, transition: { duration: 1.8, ease: "easeInOut", delay: 0.1 } },
    image:   { initial: { opacity: 0, scale: 1.03 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 2.0, ease: "easeOut", delay: 0.2 } },
    overlayClass: "bg-primary",
    useClipOnImage: false,
  },
  // Chapter III — Clip-path reveal (expanding circle)
  {
    overlay: { initial: { clipPath: "circle(0% at 50% 50%)" }, animate: { clipPath: "circle(150% at 50% 50%)" }, transition: { duration: 1.8, ease: [0.77, 0, 0.175, 1], delay: 0.1 } },
    image:   { initial: { scale: 1.15 }, animate: { scale: 1 }, transition: { duration: 2.0, ease: "easeOut", delay: 0.3 } },
    overlayClass: "", // No overlay needed — clip-path on the image wrapper itself
    useClipOnImage: true,
  },
  // Chapter IV — Zoom In (image starts large, zooms down to normal)
  {
    overlay: { initial: { scaleX: 1 }, animate: { scaleX: 0 }, transition: { duration: 1.2, ease: [0.77, 0, 0.175, 1], delay: 0.1 } },
    image:   { initial: { scale: 1.5, opacity: 0 }, animate: { scale: 1, opacity: 1 }, transition: { duration: 1.6, ease: [0.33, 1, 0.68, 1], delay: 0.4 } },
    overlayClass: "bg-primary origin-right",
    useClipOnImage: false,
  },
  // Chapter V — Zoom Out (image starts small, zooms up to normal)
  {
    overlay: { initial: { scaleY: 1 }, animate: { scaleY: 0 }, transition: { duration: 1.2, ease: [0.77, 0, 0.175, 1], delay: 0.1 } },
    image:   { initial: { scale: 0.6, opacity: 0, borderRadius: "2rem" }, animate: { scale: 1, opacity: 1, borderRadius: "0rem" }, transition: { duration: 1.4, ease: [0.33, 1, 0.68, 1], delay: 0.4 } },
    overlayClass: "bg-primary origin-bottom",
    useClipOnImage: false,
  },
  // Chapter VI — Diagonal wipe
  {
    overlay: { initial: { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }, animate: { clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)" }, transition: { duration: 1.6, ease: [0.77, 0, 0.175, 1], delay: 0.1 } },
    image:   { initial: { x: "-8%", scale: 1.08 }, animate: { x: "0%", scale: 1 }, transition: { duration: 1.8, ease: [0.33, 1, 0.68, 1], delay: 0.3 } },
    overlayClass: "bg-primary",
    useClipOnImage: false,
  },
] as const;

function TeaserCard({ chapter, index }: { chapter: typeof chapters[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-150px" });
  
  // Logic for playing video on hover (desktop) or in-view (mobile)
  const [isHovered, setIsHovered] = useState(false);
  const isVideoInView = useInView(ref, { margin: "-200px" }); // Tracks if it's currently on screen for mobile autoplay
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.matchMedia("(hover: none) and (pointer: coarse)").matches || window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (!videoRef.current) return;
    
    // Play if hovered on desktop OR if in view on mobile
    if ((isHovered && !isMobile) || (isVideoInView && isMobile)) {
      videoRef.current.play().catch(() => {
        // Silently catch autoplay restrictions
      });
    } else {
      videoRef.current.pause();
    }
  }, [isHovered, isVideoInView, isMobile]);
  
  const isEven = index % 2 === 0;
  const effect = imageEffects[index] || imageEffects[0];

  return (
    <div 
      ref={ref}
      className={`flex flex-col gap-12 lg:gap-24 items-center ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} mb-32 last:mb-0`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image/Video Container with unique reveal per chapter */}
      <div className="w-full lg:w-1/2 relative">
        <div className="relative aspect-[4/5] sm:aspect-video lg:aspect-[4/5] w-full rounded-card overflow-hidden group">
          {/* Overlay curtain — hidden for clip-path-on-image effects */}
          {!effect.useClipOnImage && (
            <motion.div
              className={`absolute inset-0 z-20 ${effect.overlayClass}`}
              initial={effect.overlay.initial}
              animate={isInView ? effect.overlay.animate : effect.overlay.initial}
              transition={effect.overlay.transition}
            />
          )}
          
          {/* Image wrapper with per-chapter animation */}
          <motion.div
            className="absolute inset-0 z-0 bg-muted overflow-hidden"
            initial={effect.useClipOnImage ? effect.overlay.initial : {}}
            animate={isInView && effect.useClipOnImage ? effect.overlay.animate : {}}
            transition={effect.useClipOnImage ? effect.overlay.transition : {}}
          >
            <motion.div
              className="absolute inset-0"
              initial={effect.image.initial}
              animate={isInView ? effect.image.animate : effect.image.initial}
              transition={effect.image.transition}
            >
              {/* The Video Layer */}
              <video
                ref={videoRef}
                src={chapter.video}
                poster={chapter.image}
                muted
                loop
                playsInline
                className={`object-cover w-full h-full transition-opacity duration-700 ${
                  (isHovered || isMobile) ? 'opacity-100' : 'opacity-0'
                }`}
              />
              
              {/* The Fallback Static Image Layer */}
              <Image
                src={chapter.image}
                alt={`[PLACEHOLDER] ${chapter.title}`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className={`object-cover transition-transform duration-[10s] ease-linear ${
                  (isHovered && !isMobile) ? 'scale-110' : 'scale-100'
                }`}
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Content Container */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <span className="text-small uppercase tracking-widest text-primary font-medium block mb-4">
            {chapter.chapter} — {chapter.subtitle}
          </span>
          <h2 className="text-h3 md:text-h2 font-serif text-foreground mb-6">
            {chapter.title}
          </h2>
          <p className="text-body text-muted-foreground/90 mb-10 max-w-lg leading-relaxed">
            {chapter.description}
          </p>
          
          <Link 
            href={chapter.href}
            className="group inline-flex items-center gap-3 text-button font-medium text-foreground hover:text-primary transition-colors"
          >
            Read this chapter
            <span className="relative flex items-center justify-center w-10 h-10 rounded-full border border-secondary group-hover:border-primary transition-colors overflow-hidden">
              <ArrowRight size={18} className="absolute group-hover:translate-x-[150%] transition-transform duration-300" />
              <ArrowRight size={18} className="absolute -translate-x-[150%] group-hover:translate-x-0 transition-transform duration-300 delay-75" />
            </span>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

export default function ChapterTeasers() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll position of the section for parallax background effects
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Background Parallax Transforms
  const y1 = useTransform(scrollYProgress, [0, 1], ["-60px", "140px"]);
  const rot1 = useTransform(scrollYProgress, [0, 1], [-30, 45]);

  const y2 = useTransform(scrollYProgress, [0, 1], ["100px", "-150px"]);
  const rot2 = useTransform(scrollYProgress, [0, 1], [0, 120]);

  const y3 = useTransform(scrollYProgress, [0, 1], ["-80px", "120px"]);
  const rot3 = useTransform(scrollYProgress, [0, 1], [45, -45]);

  const y4 = useTransform(scrollYProgress, [0, 1], ["150px", "-100px"]);
  const rot4 = useTransform(scrollYProgress, [0, 1], [-15, 60]);

  const y5 = useTransform(scrollYProgress, [0, 1], ["-120px", "180px"]);
  const rot5 = useTransform(scrollYProgress, [0, 1], [-40, 30]);

  const y6 = useTransform(scrollYProgress, [0, 1], ["80px", "-120px"]);
  const rot6 = useTransform(scrollYProgress, [0, 1], [60, 180]);

  return (
    <section ref={containerRef} className="py-section-lg bg-background overflow-hidden relative">
      
      {/* Background Decorative Layer: Rotating Watermark Images & Line-Art SVGs */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0">
        
        {/* Flower 1: Leaf Frond SVG (Left, Chapter I) */}
        <motion.div 
          className="absolute left-[-4%] top-[8%] w-48 h-48 md:w-64 md:h-64 text-secondary/15"
          style={{ y: y1, rotate: rot1 }}
        >
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
            <path d="M10 90 Q40 60 90 10" />
            <path d="M30 70 Q15 65 20 50 Q30 62 35 65" />
            <path d="M40 60 Q28 50 35 38 Q42 50 45 55" />
            <path d="M52 48 Q42 38 50 28 Q55 40 57 43" />
            <path d="M65 35 Q58 28 65 18 Q68 28 70 30" />
            <path d="M35 65 Q50 62 48 50 Q38 58 35 65" />
            <path d="M45 55 Q60 50 55 38 Q48 48 45 55" />
            <path d="M57 43 Q70 38 65 28 Q58 38 57 43" />
          </svg>
        </motion.div>

        {/* Image 1: Circular Wedding Detail (Right, near Chapter II) */}
        <motion.div 
          className="absolute right-[-6%] top-[24%] w-44 h-44 md:w-56 md:h-56 rounded-full border border-secondary/20 p-2 opacity-[0.12]"
          style={{ y: y2, rotate: rot2 }}
        >
          <div className="w-full h-full rounded-full overflow-hidden relative">
            <Image src="/inspiration-5.jpeg" alt="Wedding Detail" fill className="object-cover" />
          </div>
        </motion.div>

        {/* Flower 2: Blossom Flower SVG (Left, near Chapter III) */}
        <motion.div 
          className="absolute left-[-5%] top-[40%] w-48 h-48 md:w-60 md:h-60 text-secondary/15"
          style={{ y: y3, rotate: rot3 }}
        >
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
            <path d="M50 50 C40 30 20 40 50 50" />
            <path d="M50 50 C60 30 80 40 50 50" />
            <path d="M50 50 C30 65 40 85 50 50" />
            <path d="M50 50 C70 65 60 85 50 50" />
            <circle cx="50" cy="50" r="3" fill="currentColor" />
            <line x1="50" y1="50" x2="42" y2="38" />
            <circle cx="42" cy="38" r="1.2" fill="currentColor" />
            <line x1="50" y1="50" x2="58" y2="38" />
            <circle cx="58" cy="38" r="1.2" fill="currentColor" />
            <line x1="50" y1="50" x2="50" y2="34" />
            <circle cx="50" cy="34" r="1.2" fill="currentColor" />
          </svg>
        </motion.div>

        {/* Image 2: Circular Wedding Detail (Right, near Chapter IV) */}
        <motion.div 
          className="absolute right-[-4%] top-[56%] w-44 h-44 md:w-56 md:h-56 rounded-full border border-secondary/20 p-2 opacity-[0.12]"
          style={{ y: y4, rotate: rot4 }}
        >
          <div className="w-full h-full rounded-full overflow-hidden relative">
            <Image src="/inspiration-2.png" alt="Wedding Detail" fill className="object-cover" />
          </div>
        </motion.div>

        {/* Flower 3: Botanical Stem SVG (Left, near Chapter V) */}
        <motion.div 
          className="absolute left-[-4%] top-[72%] w-48 h-48 md:w-64 md:h-64 text-secondary/15"
          style={{ y: y5, rotate: rot5 }}
        >
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
            <path d="M50 95 C50 65 30 40 45 10 M45 10 C48 8 52 8 55 10 C70 40 50 65 50 95" />
            <path d="M47 35 C32 30 25 45 42 50 C44 50 46 48 47 46 Z" />
            <path d="M53 50 C68 45 75 60 58 65 C56 65 54 63 53 61 Z" />
            <path d="M48 65 C35 60 30 75 45 80 C47 80 48 78 48 76 Z" />
          </svg>
        </motion.div>

        {/* Image 3: Circular Wedding Detail (Right, near Chapter VI) */}
        <motion.div 
          className="absolute right-[-6%] top-[86%] w-44 h-44 md:w-56 md:h-56 rounded-full border border-secondary/20 p-2 opacity-[0.12]"
          style={{ y: y6, rotate: rot6 }}
        >
          <div className="w-full h-full rounded-full overflow-hidden relative">
            <Image src="/inspiration-8.jpeg" alt="Wedding Detail" fill className="object-cover" />
          </div>
        </motion.div>

      </div>

      <Container className="relative z-10">
        <div className="max-w-7xl mx-auto">
          {chapters.map((chapter, i) => (
            <TeaserCard key={chapter.id} chapter={chapter} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}

