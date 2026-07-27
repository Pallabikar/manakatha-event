import React from "react";
import { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import VenuesGrid from "@/components/VenuesGrid";
import PageHero from "@/components/PageHero";
import BackButton from "@/components/BackButton";

export const metadata: Metadata = {
  title: "Luxury Wedding Venues | Manakatha Events",
  description: "Browse our exclusive collection of luxury wedding venues, from heritage palaces to beachfront resorts. Find the perfect venue for your destination wedding.",
};

export default function VenuesListPage() {
  return (
    <main className="min-h-screen pb-section-lg bg-background">
      <PageHero 
        headline="Where your story is staged."
        imageSrc="/placeholder-hero-3.jpg"
        altText="[PLACEHOLDER] Venues Hero"
      />
      <Container>
        <BackButton />
        
        {/* Our Venue Services Section */}
        <section className="mt-6 mb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Services Copy */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div>
              <span className="text-small uppercase tracking-widest text-primary font-medium block mb-3">
                Venue Management
              </span>
              <h1 className="text-h2 font-serif text-foreground mb-4 leading-tight">
                Perfect venues create perfect beginnings
              </h1>
              <p className="text-body text-muted/80 leading-relaxed">
                Finding the right venue is the foundation of an unforgettable event. Our team brings expertise and extensive networks to ensure your celebration unfolds in a space that&apos;s nothing short of magical.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <div className="border-b border-secondary/20 pb-4">
                <span className="text-caption text-primary uppercase tracking-widest font-bold block mb-1">01</span>
                <h3 className="font-serif text-h5 text-foreground mb-1">Venue Shortlisting & Site Visits</h3>
                <p className="text-small text-muted/80 leading-relaxed">Curated selection based on your vision and guest count</p>
              </div>
              <div className="border-b border-secondary/20 pb-4">
                <span className="text-caption text-primary uppercase tracking-widest font-bold block mb-1">02</span>
                <h3 className="font-serif text-h5 text-foreground mb-1">Negotiation & Coordination</h3>
                <p className="text-small text-muted/80 leading-relaxed">Best rates and seamless vendor partnerships</p>
              </div>
              <div>
                <span className="text-caption text-primary uppercase tracking-widest font-bold block mb-1">03</span>
                <h3 className="font-serif text-h5 text-foreground mb-1">Layout Planning & Logistics</h3>
                <p className="text-small text-muted/80 leading-relaxed">Space optimization, permits, and flow management</p>
              </div>
            </div>
          </div>

          {/* Right Column: 2x2 Image Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            <div className="relative aspect-square rounded-card overflow-hidden shadow-md border border-white/10">
              <Image 
                src="/venue-service-1.png" 
                alt="Luxury outdoor wedding dining setup" 
                fill 
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover hover:scale-105 transition-transform duration-700" 
              />
            </div>
            <div className="relative aspect-square rounded-card overflow-hidden shadow-md border border-white/10">
              <Image 
                src="/venue-service-2.jpeg" 
                alt="Stunning oceanfront wedding altar canopy" 
                fill 
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover hover:scale-105 transition-transform duration-700" 
              />
            </div>
            <div className="relative aspect-square rounded-card overflow-hidden shadow-md border border-white/10">
              <Image 
                src="/venue-service-3.png" 
                alt="Enchanting outdoor garden tables under warm lighting" 
                fill 
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover hover:scale-105 transition-transform duration-700" 
              />
            </div>
            <div className="relative aspect-square rounded-card overflow-hidden shadow-md border border-white/10">
              <Image 
                src="/venue-service-4.png" 
                alt="Opulent hotel ballroom banquet tables with floral centerpieces" 
                fill 
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover hover:scale-105 transition-transform duration-700" 
              />
            </div>
          </div>
        </section>

        {/* Venues Showcase Section */}
        <section className="border-t border-secondary/20 pt-16">
          <div className="max-w-3xl mb-12">
            <span className="text-small uppercase tracking-widest text-primary font-medium block mb-3">
              Portfolio
            </span>
            <h2 className="text-h2 font-serif text-foreground mb-4">
              Our Curated Venues
            </h2>
            <p className="text-body text-muted/80 leading-relaxed">
              Our exclusive portfolio features only the most spectacular properties. Whether you dream of a regal palace, a sun-kissed beach resort, or a cliffside sanctuary, discover the ultimate setting for your celebration.
            </p>
          </div>
          
          <VenuesGrid />
        </section>
      </Container>
    </main>
  );
}
