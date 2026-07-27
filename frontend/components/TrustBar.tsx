"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";

function Sparkles({ isVisible }: { isVisible: boolean }) {
  if (!isVisible) return null;
  
  // A small burst of particles radiating outward
  const particles = Array.from({ length: 6 });
  
  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
      {particles.map((_, i) => {
        const angle = (i / particles.length) * Math.PI * 2;
        const radius = 60;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        
        return (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 bg-secondary rounded-full"
            initial={{ opacity: 1, x: 0, y: 0, scale: 0 }}
            animate={{ 
              opacity: [1, 1, 0], 
              x: x, 
              y: y, 
              scale: [0, 1.5, 0] 
            }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        );
      })}
    </div>
  );
}

function Counter({ end, suffix = "", duration = 2 }: { end: number, suffix?: string, duration?: number }) {
  const [count, setCount] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let startTime: number;
      let animationFrame: number;

      const animate = (time: number) => {
        if (!startTime) startTime = time;
        const progress = (time - startTime) / (duration * 1000);
        
        if (progress < 1) {
          // Easing function for smooth slowdown
          const easeOutQuart = 1 - Math.pow(1 - progress, 4);
          setCount(Math.floor(end * easeOutQuart));
          animationFrame = requestAnimationFrame(animate);
        } else {
          setCount(end);
          setIsDone(true); // Trigger particles
        }
      };

      animationFrame = requestAnimationFrame(animate);

      return () => cancelAnimationFrame(animationFrame);
    }
  }, [isInView, end, duration]);

  // For floats (like 4.9), format the output properly
  const displayCount = end % 1 !== 0 ? (count / 10).toFixed(1) : count;

  return (
    <div ref={ref} className="relative inline-block">
      <div className="text-h1 font-serif text-primary relative z-10">
        {displayCount}{suffix}
      </div>
      <AnimatePresence>
        {isDone && <Sparkles isVisible={isDone} />}
      </AnimatePresence>
    </div>
  );
}

export default function TrustBar() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-section-md bg-secondary/20 border-t border-secondary" ref={ref}>
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-primary/20">
          
          <motion.div 
            className="flex flex-col items-center pt-8 md:pt-0"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Counter end={150} suffix="+" duration={2} />
            <p className="text-body text-muted-foreground/80 mt-2 font-medium uppercase tracking-widest">Weddings Planned</p>
          </motion.div>

          <motion.div 
            className="flex flex-col items-center pt-8 md:pt-0"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Counter end={12} duration={2} />
            <p className="text-body text-muted-foreground/80 mt-2 font-medium uppercase tracking-widest">Global Destinations</p>
          </motion.div>

          <motion.div 
            className="flex flex-col items-center pt-8 md:pt-0"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            {/* Using 49 as end to animate to 4.9 via the float logic in Counter */}
            <Counter end={49} duration={2} />
            <p className="text-body text-muted-foreground/80 mt-2 font-medium uppercase tracking-widest">Average Rating</p>
          </motion.div>

        </div>
      </Container>
    </section>
  );
}
