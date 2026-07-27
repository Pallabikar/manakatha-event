"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { PenTool, Users, HeartHandshake, Plane, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";

const services = [
  {
    icon: PenTool,
    title: "Planning & Design",
    desc: "Every great story starts with a vision. We collaborate closely with you to define your aesthetic, color palettes, and overall vibe, translating your dreams into a comprehensive, cohesive design blueprint."
  },
  {
    icon: Users,
    title: "Vendor Coordination",
    desc: "A masterpiece requires a master orchestra. We leverage our exclusive network to curate the perfect team of decorators, photographers, and caterers, managing all contracts and communication on your behalf."
  },
  {
    icon: HeartHandshake,
    title: "Hospitality & Guest Experience",
    desc: "Your guests are our VIPs. From personalized welcome hampers to dedicated hospitality desks and seamless check-in processes, we ensure every attendee feels pampered from the moment they arrive."
  },
  {
    icon: Plane,
    title: "Logistics & Travel",
    desc: "Moving hundreds of people across borders is an art form. We handle all ground transportation, flight coordination, and complex logistics timelines so you never have to worry about who is where."
  },
  {
    icon: CheckCircle2,
    title: "On-Ground Execution",
    desc: "When the big day arrives, you are the star, not the stage manager. Our shadow coordinators and on-ground team execute the timeline flawlessly behind the scenes, ensuring perfection in every moment."
  }
];

function TimelineStep({ service, index }: { service: any, index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const isEven = index % 2 === 0;

  return (
    <div className={`relative flex flex-col md:flex-row items-center justify-between gap-8 md:gap-16 mb-24 md:mb-32 group ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`} ref={ref}>
      
      {/* Timeline Line (Desktop only) */}
      <div className="hidden md:block absolute left-1/2 top-0 bottom-[-8rem] w-[2px] bg-secondary/20 -translate-x-1/2 -z-10" />

      {/* Content Side */}
      <div className={`flex-1 w-full text-center ${isEven ? 'md:text-right' : 'md:text-left'}`}>
        <motion.div
          initial={{ opacity: 0, x: isEven ? -30 : 30 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isEven ? -30 : 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <span className="text-small uppercase tracking-widest text-primary font-medium block mb-3">
            Phase 0{index + 1}
          </span>
          <h3 className="font-serif text-h3 mb-4 text-foreground">{service.title}</h3>
          <p className="text-body text-muted/80 leading-relaxed max-w-md mx-auto md:mx-0 inline-block">
            {service.desc}
          </p>
        </motion.div>
      </div>

      {/* Icon/Image Side with Curtain Reveal */}
      <div className="flex-shrink-0 relative z-10 mx-auto md:mx-0">
        <div className="relative w-48 h-48 md:w-56 md:h-56 flex items-center justify-center overflow-hidden rounded-full bg-background shadow-xl border-4 border-secondary/20 group-hover:border-primary/50 transition-colors duration-500">
          {/* Signature Curtain Reveal from Phase 5 */}
          <motion.div
            className="absolute inset-0 z-20 bg-primary origin-bottom"
            initial={{ scaleY: 1 }}
            animate={isInView ? { scaleY: 0 } : { scaleY: 1 }}
            transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1], delay: 0.2 }}
          />
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <service.icon size={64} strokeWidth={1} className="text-primary group-hover:scale-110 transition-transform duration-500" />
          </motion.div>
        </div>
      </div>

      {/* Empty Spacer Side */}
      <div className="hidden md:block flex-1" />

    </div>
  );
}

export default function ServicesTimeline() {
  return (
    <div className="relative w-full max-w-5xl mx-auto py-16">
      {services.map((service, i) => (
        <TimelineStep key={i} service={service} index={i} />
      ))}
    </div>
  );
}
