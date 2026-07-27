"use client";

import React from "react";
import Link from "next/link";
import { Camera, Utensils, Music, Truck, Star, Sparkles, Gem, Paintbrush } from "lucide-react";
import { Container } from "@/components/ui/Container";

const services = [
  { name: "Decor & Design", icon: Paintbrush },
  { name: "Photography", icon: Camera },
  { name: "Fine Catering", icon: Utensils },
  { name: "Entertainment", icon: Music },
  { name: "Logistics", icon: Truck },
  { name: "Bridal Styling", icon: Sparkles },
  { name: "Choreography", icon: Star },
  { name: "Jewelry Sourcing", icon: Gem },
];

export default function VendorMarquee() {
  return (
    <section className="py-24 bg-foreground text-background overflow-hidden border-y-8 border-secondary">
      <Container className="mb-12 text-center">
        <span className="text-small uppercase tracking-widest text-secondary font-medium block mb-3">
          Chapter 4
        </span>
        <h2 className="text-h3 md:text-h2 font-serif text-background">
          Curated Vendors & Services
        </h2>
      </Container>

      {/* Marquee Container */}
      <div className="relative w-full overflow-hidden flex flex-col gap-12">
        {/* CSS-based infinite scroll */}
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[...services, ...services, ...services].map((service, index) => (
            <Link 
              key={index} 
              href="/services"
              className="flex flex-col items-center justify-center gap-4 px-12 md:px-20 group"
            >
              <div className="w-24 h-24 rounded-full border border-secondary/30 flex items-center justify-center bg-background/5 group-hover:bg-secondary group-hover:text-foreground transition-all duration-300">
                <service.icon size={32} strokeWidth={1.5} />
              </div>
              <span className="text-body font-medium text-background/80 group-hover:text-secondary transition-colors whitespace-nowrap">
                {service.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
