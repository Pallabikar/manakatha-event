"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { getTransitionForRoute } from "@/lib/transitions";
import { AppProgressBar as ProgressBar } from "next-nprogress-bar";

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  
  // Track previous path to know direction
  const [prevPath, setPrevPath] = useState(pathname);
  
  useEffect(() => {
    setPrevPath(pathname);
  }, [pathname]);

  const transitionType = shouldReduceMotion ? 'fallback' : getTransitionForRoute(pathname);

  // Define the master variants for the container.
  // We use standard fade for the main content to avoid layout thrashing,
  // and we render specific visual overlays (curtains, wipes) inside the components below.
  const containerVariants = {
    initial: { opacity: 0 },
    enter: { 
      opacity: 1, 
      transition: { duration: 0.5, ease: "easeInOut", staggerChildren: 0.1 } 
    },
    exit: { 
      opacity: 0, 
      transition: { duration: 0.4, ease: "easeInOut" } 
    }
  };

  return (
    <>
      {/* Fallback progress bar if a route fetch takes a while */}
      <ProgressBar height="3px" color="#C7A254" options={{ showSpinner: false }} shallowRouting />
      
      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          initial="initial"
          animate="enter"
          exit="exit"
          variants={containerVariants}
          className="relative min-h-screen w-full"
        >
          {/* Overlays for specific enter animations */}
          {transitionType === 'destinations' && <CurtainReveal />}
          {transitionType === 'styles' && <SplitScreenWipe />}
          {transitionType === 'services' && <VerticalUnroll />}
          {transitionType === 'vendors' && <MosaicAssemble />}
          {transitionType === 'venues' && <CardPeel />}
          
          {/* Film grain for About page using inline SVG */}
          {transitionType === 'about' && (
            <motion.div 
              className="pointer-events-none fixed inset-0 z-50 opacity-20 mix-blend-multiply"
              style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.15 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
            />
          )}

          {/* Special wrapper for Home (Zoom effect) */}
          {transitionType === 'home' ? (
            <motion.div
              initial={{ scale: 1.05 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              {children}
            </motion.div>
          ) : (
            children
          )}
        </motion.div>
      </AnimatePresence>
    </>
  );
}

// ---------------------------------------------------------
// Overlay Components for Specific Transitions
// These mount and animate over the page content, then disappear
// ---------------------------------------------------------

function CurtainReveal() {
  return (
    <div className="pointer-events-none fixed inset-0 z-50 flex w-full h-full">
      <motion.div
        className="h-full w-1/2 bg-primary"
        initial={{ x: 0 }}
        animate={{ x: "-100%" }}
        transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1], delay: 0.2 }}
      />
      <motion.div
        className="h-full w-1/2 bg-primary"
        initial={{ x: 0 }}
        animate={{ x: "100%" }}
        transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1], delay: 0.2 }}
      />
    </div>
  );
}

function SplitScreenWipe() {
  return (
    <div className="pointer-events-none fixed inset-0 z-50 flex flex-col w-full h-full">
      <motion.div
        className="w-full h-1/2 bg-secondary"
        initial={{ x: "-100%" }}
        animate={{ x: "100%" }}
        transition={{ duration: 1, ease: "easeInOut" }}
      />
      <motion.div
        className="w-full h-1/2 bg-primary"
        initial={{ x: "100%" }}
        animate={{ x: "-100%" }}
        transition={{ duration: 1, ease: "easeInOut" }}
      />
    </div>
  );
}

function VerticalUnroll() {
  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-50 w-full bg-background border-b-8 border-secondary"
      initial={{ height: "100vh" }}
      animate={{ height: "0vh" }}
      transition={{ duration: 0.8, ease: [0.85, 0, 0.15, 1], delay: 0.1 }}
    />
  );
}

function MosaicAssemble() {
  // A 3x3 grid of tiles that fade/scale out
  const tiles = Array.from({ length: 9 });
  return (
    <div className="pointer-events-none fixed inset-0 z-50 grid grid-cols-3 grid-rows-3 w-full h-full">
      {tiles.map((_, i) => (
        <motion.div
          key={i}
          className="bg-primary/90 w-full h-full"
          initial={{ opacity: 1, scale: 1 }}
          animate={{ opacity: 0, scale: 0 }}
          transition={{ 
            duration: 0.6, 
            ease: "easeOut", 
            delay: 0.1 + (i % 3) * 0.1 + Math.floor(i / 3) * 0.1 
          }}
        />
      ))}
    </div>
  );
}

function CardPeel() {
  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-50 w-full h-full bg-card shadow-2xl origin-left"
      initial={{ rotateY: 0, opacity: 1 }}
      animate={{ rotateY: 90, opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeIn" }}
      style={{ perspective: "1200px" }}
    />
  );
}
