import React from "react";
import { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import VendorsGrid from "@/components/VendorsGrid";
import PageHero from "@/components/PageHero";
import BackButton from "@/components/BackButton";

export const metadata: Metadata = {
  title: "Wedding Vendors & Artisans | Manakatha Events",
  description: "Meet the artisans behind the magic. From award-winning photographers to master decorators, explore our curated network of India's finest wedding vendors.",
};

export default function VendorsListPage() {
  return (
    <main className="min-h-screen pb-section-lg bg-background">
      <PageHero 
        headline="The artists behind every chapter."
        imageSrc="/placeholder-hero-5.jpg"
        altText="[PLACEHOLDER] Vendors Hero"
      />
      <Container>
        <BackButton />
        <div className="max-w-3xl mb-12 mt-6">
          <p className="text-body md:text-h5 font-serif text-muted/90 leading-relaxed">
            A masterpiece requires masters. Discover our curated network of India&apos;s finest decorators, photographers, caterers, and entertainers who bring extraordinary visions to life.
          </p>
        </div>
        
        <VendorsGrid />
      </Container>
    </main>
  );
}
