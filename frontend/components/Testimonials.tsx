"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";

const testimonials = [
  {
    id: 1,
    name: "Priya & Rahul",
    type: "Coastal Destination Vows",
    text: "Flawless execution, every detail was magical. The team transformed our vision into reality with such grace and professionalism. They handled our three-day celebration with multiple events seamlessly, and we could actually enjoy our own wedding without stress. Truly grateful for their expertise!",
  },
  {
    id: 2,
    name: "Anjali & Vikram",
    type: "Royal Heritage Celebration",
    text: "We had a dream wedding and Manakatha made it possible! From our first meeting to the last dance, every moment exceeded our expectations. The attention to detail, creative vision, and flawless coordination made our destination wedding in Udaipur absolutely magical. We're still receiving compliments months later!",
  },
  {
    id: 3,
    name: "Meera & Aditya",
    type: "Luxury Palace Celebration",
    text: "Working with Manakatha was the best decision we made. They took our scattered ideas and created a cohesive, stunning celebration that felt uniquely ours. The decor was breathtaking, the coordination was perfect, and their creative team brought elements we never would have imagined. Absolutely worth every penny!",
  }
];

export default function Testimonials() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Duplicate for seamless infinite loop
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="py-section-lg bg-secondary/5 overflow-hidden">
      <Container className="mb-16">
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-small uppercase tracking-widest text-primary font-medium block mb-3">
            Legacy
          </span>
          <h2 className="text-h2 md:text-h1 font-serif text-foreground tracking-tight">
            Stories written in gold
          </h2>
        </motion.div>
      </Container>

      {/* The Marquee Track wrapper with Staggered Entrance */}
      <motion.div 
        className="relative w-full flex overflow-hidden"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
      >
        {/* Gradient fades on left/right edges for that cinematic feel */}
        <div className="absolute inset-y-0 left-0 w-24 md:w-48 bg-gradient-to-r from-[#FAFAFA] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 md:w-48 bg-gradient-to-l from-[#FAFAFA] to-transparent z-10 pointer-events-none" />

        {/* The infinite scrolling container using CSS animation */}
        <div
          className="flex gap-6 px-3 py-4 w-max animate-marquee hover:[animation-play-state:paused]"
        >
          {duplicatedTestimonials.map((testimonial, idx) => (
            <div 
              key={idx}
              className="w-[350px] md:w-[450px] flex-shrink-0 cursor-default"
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div 
                className={`h-full bg-white/60 backdrop-blur-md border border-white/40 p-8 md:p-10 rounded-card shadow-lg transition-all duration-500 ease-out ${
                  hoveredIndex === null 
                    ? "opacity-100 scale-100" 
                    : hoveredIndex === idx 
                      ? "opacity-100 scale-[1.02] shadow-2xl bg-white/90 border-primary/20" 
                      : "opacity-40 scale-[0.98]"
                }`}
              >
                <Quote size={32} className="text-primary/20 mb-6" />
                <p className="text-body font-serif text-foreground/90 leading-relaxed mb-8">
                  &quot;{testimonial.text}&quot;
                </p>
                <div>
                  <h4 className="text-small font-bold text-foreground tracking-wide uppercase">
                    {testimonial.name}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    {testimonial.type}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
