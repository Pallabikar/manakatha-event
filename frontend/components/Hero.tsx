"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { ChevronDown } from "lucide-react";

const headline = "Where every event tells a story...";
const characters = headline.split(""); // Letter by letter reveal

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const [isTouch, setIsTouch] = useState(true);

  useEffect(() => {
    const checkTouch = () => {
      const isTouchDevice = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
      const isMobileWidth = window.innerWidth < 768;
      setIsTouch(isTouchDevice || isMobileWidth);
    };
    
    checkTouch();
    window.addEventListener("resize", checkTouch);
    return () => window.removeEventListener("resize", checkTouch);
  }, []);

  // Scroll logic for the crossfade into the parallax moment
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Crossfade between video (0 to 0.5 scroll) and parallax still (0.5 to 1 scroll)
  const videoOpacity = useTransform(scrollYProgress, [0, 0.4, 0.5], [1, 1, 0]);
  const stillOpacity = useTransform(scrollYProgress, [0.4, 0.6], [0, 1]);
  
  // Parallax layers for the second moment
  const bgY = useTransform(scrollYProgress, [0.5, 1], ["0%", "20%"]);
  const mgY = useTransform(scrollYProgress, [0.5, 1], ["0%", "5%"]);
  const fgY = useTransform(scrollYProgress, [0.5, 1], ["20%", "-10%"]);

  const handleScrollToNext = () => {
    const nextSection = document.getElementById("next-section");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section ref={containerRef} className="relative h-[200vh] w-full bg-background">
      
      {/* Sticky Container holds the visual stack */}
      <div className="sticky top-0 h-[100vh] w-full overflow-hidden">
        
        {/* Cinematic Fade Transition Overlay */}
        <motion.div
          className="absolute inset-0 z-40 bg-background"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }}
        />

        {/* ============================================================ */}
        {/* MOMENT 1: The Video Hero */}
        {/* ============================================================ */}
        <motion.div style={{ opacity: videoOpacity }} className="absolute inset-0 z-10">
          <motion.div
            className="absolute inset-0 z-0"
            animate={{ scale: [1, 1.05] }} // Slow Ken Burns zoom
            transition={{ duration: 20, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
          >
            <video
              src="/placeholder-video.mp4"
              poster="/placeholder-hero.jpg"
              autoPlay
              loop
              muted
              playsInline
              className="object-cover w-full h-full"
            />
            {/* Dark overlay to make text readable */}
            <div className="absolute inset-0 bg-black/50" />
          </motion.div>

          {/* Content */}
          <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">
            <h1 className="flex flex-wrap justify-center text-h2 md:text-h1 font-serif tracking-tight max-w-5xl overflow-hidden">
              {characters.map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    ease: "easeOut",
                    delay: 1 + index * 0.03, // Letter by letter
                  }}
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 2.5 }} // Fades in after headline
              className="mt-6 md:mt-8 max-w-2xl text-body md:text-h6 text-white/90"
            >
              Crafting Moments. Creating Magic.
            </motion.p>
          </div>
          
          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.5, duration: 1 }}
            className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 cursor-pointer"
          >
            <span className="text-caption uppercase tracking-[0.2em] text-white/70">Scroll to explore</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            >
              <ChevronDown className="text-white/70" size={20} />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* ============================================================ */}
        {/* MOMENT 2: The Parallax Depth Moment */}
        {/* ============================================================ */}
        <motion.div style={{ opacity: stillOpacity }} className="absolute inset-0 z-20 pointer-events-none bg-black">
          
          {/* Background Layer (Moves slow down) */}
          <motion.div style={{ y: bgY }} className="absolute inset-[-10%] z-0">
            <Image
              src="/placeholder-hero-2.jpg"
              alt="Background"
              fill
              className="object-cover opacity-60"
            />
          </motion.div>
          
          {/* Midground Layer (Moves slightly) */}
          <motion.div style={{ y: mgY }} className="absolute inset-[-5%] z-10 flex items-center justify-center">
             {/* We use an image with transparency ideally, but we'll simulate depth by scaling/placing images */}
             <div className="relative w-full h-[60%] border-y border-white/20">
               <Image
                 src="/placeholder-hero-3.jpg"
                 alt="Midground"
                 fill
                 className="object-cover opacity-80 mix-blend-screen"
               />
             </div>
          </motion.div>

          {/* Foreground Text Layer (Moves fast up) */}
          <motion.div style={{ y: fgY }} className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6">
            <h2 className="text-h3 md:text-h2 font-serif text-white max-w-4xl tracking-tight drop-shadow-2xl">
              A deeply personal narrative, <br/>set against the world's most breathtaking canvases.
            </h2>
            <div className="mt-12 pointer-events-auto">
              <button
                onClick={handleScrollToNext}
                className="group relative inline-flex items-center justify-center overflow-hidden rounded-button border border-white/30 bg-white/10 px-8 py-4 font-medium text-white backdrop-blur-sm transition-all hover:bg-white hover:text-foreground"
              >
                Enter the Chapters
              </button>
            </div>
          </motion.div>
        </motion.div>
        
      </div>
      
      {/* Invisible anchor point for the next section button */}
      <div id="next-section" className="absolute bottom-0 h-10 w-full" />
    </section>
  );
}
