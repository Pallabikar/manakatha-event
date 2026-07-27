"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Compass, PenTool, HeartHandshake } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    icon: Compass,
    title: "1. Discover",
    desc: "We begin by understanding your vision, cultural nuances, and the unique story you want to tell on your special day."
  },
  {
    icon: PenTool,
    title: "2. Design",
    desc: "Our creative team meticulously crafts every aesthetic detail, from breathtaking venues to bespoke floral arrangements."
  },
  {
    icon: HeartHandshake,
    title: "3. Deliver",
    desc: "Experience a flawless celebration while we flawlessly execute the logistics and timeline behind the scenes."
  }
];

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-section-lg bg-secondary/10" ref={ref}>
      <Container>
        <SectionHeading 
          title="How It Works" 
          subtitle="Chapter 2: The Process" 
          className="text-center mb-16" 
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-[4.5rem] left-[15%] right-[15%] h-[2px] bg-primary/20 z-0" />
          
          {steps.map((step, i) => (
            <div key={i} className="relative z-10 flex flex-col items-center text-center group">
              <div className="relative w-36 h-36 mb-8 flex items-center justify-center overflow-hidden rounded-card bg-background shadow-sm border border-secondary">
                {/* Signature Curtain Reveal */}
                <motion.div
                  className="absolute inset-0 z-20 bg-primary origin-bottom"
                  initial={{ scaleY: 1 }}
                  animate={isInView ? { scaleY: 0 } : { scaleY: 1 }}
                  transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1], delay: i * 0.2 }}
                />
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.5, opacity: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.2 + 0.4 }}
                >
                  <step.icon size={48} strokeWidth={1.5} className="text-primary group-hover:scale-110 transition-transform duration-500" />
                </motion.div>
              </div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: i * 0.2 + 0.6 }}
              >
                <h3 className="font-serif text-h4 mb-3">{step.title}</h3>
                <p className="text-body text-muted/80">{step.desc}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
