import React from "react";
import { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";

import WeddingStylesList from "@/components/WeddingStylesList";
import DiscoveryModal from "@/components/DiscoveryModal";

import PageHero from "@/components/PageHero";
import BackButton from "@/components/BackButton";

export const metadata: Metadata = {
  title: "Wedding Styles & Decor | Manakatha Events",
  description: "Explore our curated wedding styles and signature event decor. From royal traditional settings to minimal modern installations, we curate visual poetry.",
};

const decorFeatures = [
  {
    title: "Stage & Backdrop Design",
    desc: "Dramatic focal points that capture attention and create stunning photo moments."
  },
  {
    title: "Mandap & Entrance Setups",
    desc: "Traditional elegance reimagined with contemporary flair and personal touches."
  },
  {
    title: "Table Centerpieces & Floral Styling",
    desc: "Exquisite arrangements that transform dining into an immersive sensory experience."
  },
  {
    title: "Lighting & Installations",
    desc: "Atmospheric illumination that sets the mood and enhances every architectural detail."
  },
  {
    title: "Photobooth Zones",
    desc: "Instagram-worthy spaces designed for memorable moments and guest engagement."
  }
];

export default function WeddingStylesPage() {
  return (
    <main className="min-h-screen pb-section-lg bg-background">
      <DiscoveryModal />
      <PageHero 
        headline="Choose your genre."
        imageSrc="/placeholder-hero-4.jpg"
        altText="Wedding Styles Hero"
      />
      <Container className="max-w-5xl">
        <BackButton />
        <div className="mb-12 mt-6 text-center mx-auto">
          <p className="text-body md:text-h5 font-serif text-muted/90 leading-relaxed text-balance mx-auto">
            People choose the vibe first. Destinations come next. 
            Before you pinpoint a location on the map, you envision a feeling. 
            Do you see yourselves exchanging vows barefoot on golden sands, or amidst the majestic pillars of a centuries-old royal palace? 
            Explore our curated genres of celebration to find the aesthetic that perfectly frames your story.
          </p>
        </div>

        {/* Event Decor Services */}
        <section className="mb-24 pt-8 border-t border-secondary/10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-small uppercase tracking-widest text-primary font-medium block mb-3">
              Atmosphere & Styling
            </span>
            <h2 className="text-h2 font-serif text-foreground mb-4">
              Event Decor
            </h2>
            <h3 className="font-serif text-h4 text-primary mb-3">
              Signature decor that narrates your love story
            </h3>
            <p className="text-body text-muted/85 leading-relaxed">
              Every element of decor is carefully curated to create visual poetry. From grand entrances that take your breath away to intimate table settings that spark conversation, we craft environments where beauty and meaning intertwine.
            </p>
          </div>

          {/* Capabilities List */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-12">
            {decorFeatures.map((feat, index) => (
              <div 
                key={index} 
                className="bg-card border border-secondary/15 p-6 rounded-card shadow-sm hover:shadow-md transition-shadow flex flex-col gap-2"
              >
                <h4 className="font-serif text-h5 text-primary leading-tight">{feat.title}</h4>
                <p className="text-caption text-muted/80 leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>

          {/* Brochure Images Layout */}
          <div className="flex flex-col gap-4 max-w-4xl mx-auto">
            {/* Row 1: 3 images */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative aspect-[4/5] rounded-card overflow-hidden shadow-md border border-white/10">
                <Image 
                  src="/decor-service-1.png" 
                  alt="Chandelier and draping decor setup" 
                  fill 
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover hover:scale-105 transition-transform duration-700" 
                />
              </div>
              <div className="relative aspect-[4/5] rounded-card overflow-hidden shadow-md border border-white/10">
                <Image 
                  src="/decor-service-2.png" 
                  alt="Gold arch stage backdrop with palm leaves" 
                  fill 
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover hover:scale-105 transition-transform duration-700" 
                />
              </div>
              <div className="relative aspect-[4/5] rounded-card overflow-hidden shadow-md border border-white/10">
                <Image 
                  src="/decor-service-3.png" 
                  alt="Stage backdrop setup with white sofa and hanging flowers" 
                  fill 
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover hover:scale-105 transition-transform duration-700" 
                />
              </div>
            </div>
            {/* Row 2: 1 wide mandap image */}
            <div className="relative aspect-[21/9] rounded-card overflow-hidden shadow-md border border-white/10 w-full">
              <Image 
                src="/decor-service-4.png" 
                alt="Grand floral mandap stage setup" 
                fill 
                sizes="100vw"
                className="object-cover hover:scale-105 transition-transform duration-700" 
              />
            </div>
          </div>
        </section>

        {/* Wedding Styles Showcase */}
        <section className="border-t border-secondary/20 pt-16 mb-16">
          <div className="max-w-3xl mb-12">
            <span className="text-small uppercase tracking-widest text-primary font-medium block mb-3">
              Portfolio
            </span>
            <h2 className="text-h2 font-serif text-foreground mb-4">
              Signature Aesthetics
            </h2>
            <p className="text-body text-muted/80 leading-relaxed">
              Whether you envision traditional grandeur or contemporary minimalism, explore some of our signature styles and imagine the possibilities for your celebration.
            </p>
          </div>
          
          <WeddingStylesList />
        </section>

        {/* Destination Weddings Details */}
        <section className="mt-24 pt-16 border-t border-secondary/20">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-small uppercase tracking-widest text-primary font-medium block mb-3">
              Experience
            </span>
            <h2 className="text-h3 md:text-h2 font-serif text-foreground mb-6">
              Destination Weddings
            </h2>
            <p className="text-body text-muted/80 leading-relaxed">
              From intimate beach vows to royal palace weddings, we specialize in creating destination experiences that reflect your unique love story. Whether you dream of saying &quot;I do&quot; under swaying palms or in a centuries-old palace, we bring your vision to life with impeccable attention to every detail.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {/* Left Column: Popular Destinations */}
            <div className="bg-card border border-secondary/20 p-8 rounded-card shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-h4 text-primary mb-4">Popular Destinations</h3>
                <p className="text-body text-muted/80 leading-relaxed mb-6">
                  From heritage palaces to tropical beaches, we&apos;ve curated celebrations in the world&apos;s most enchanting locations.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Jaipur", "Udaipur", "Goa", "Hyderabad", "Mahabalipuram", "Kochi", "Bali", "Dubai"].map((dest) => (
                  <span 
                    key={dest} 
                    className="text-small font-medium text-foreground bg-secondary/10 border border-secondary/20 px-3 py-1.5 rounded-full"
                  >
                    {dest}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Column: What We Handle */}
            <div className="bg-card border border-secondary/20 p-8 rounded-card shadow-sm">
              <h3 className="font-serif text-h4 text-primary mb-6">What We Handle</h3>
              <ul className="flex flex-col gap-4">
                {[
                  "Venue scouting & booking at premium locations",
                  "Complete travel & guest logistics management",
                  "Legal documentation & cultural requirements",
                  "Decor & theme coordination tailored to the destination",
                  "Local vendor partnerships & quality assurance",
                  "Curated guest experiences, activities & themed events"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2.5" />
                    <span className="text-body text-muted/80 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </Container>
    </main>
  );
}
