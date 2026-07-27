import React from "react";
import { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import InquiryForm from "@/components/InquiryForm";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import FAQ from "@/components/FAQ";
import { MessageCircle, MapPin, Mail } from "lucide-react";
import PageHero from "@/components/PageHero";
import BackButton from "@/components/BackButton";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "About Us | Manakatha Events",
  description: "Learn about Manakatha Events, specializing in luxury weddings, destination experiences, and grand celebrations across India and beyond.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen pb-0 bg-background relative">
      <PageHero 
        headline="Where every event tells a story."
        imageSrc="/placeholder-hero-7.jpg"
        altText="About Manakatha Events"
      />
      
      {/* Mobile Sticky CTA */}
      <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-full px-6">
        <a 
          href="#contact"
          className="bg-primary text-white w-full py-4 rounded-button shadow-xl flex items-center justify-center gap-2 font-medium"
        >
          Begin Your Story
        </a>
      </div>

      <Container>
        <BackButton />
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 mt-6 mb-24 relative">
          
          {/* Left Column: Narrative Content */}
          <div className="flex-1 lg:w-7/12">
            <div className="mb-16">
              <SectionHeading 
                as="h1"
                title="Crafting Moments. Creating Magic." 
                subtitle="Who We Are"
              />
              <p className="text-body md:text-h5 font-serif text-muted/90 leading-relaxed text-balance mb-8">
                Manakatha Events is a full-service event management company specializing in luxury weddings, destination experiences, and grand celebrations across India and beyond. We believe every celebration deserves to be extraordinary, and we&apos;re dedicated to making that vision a reality.
              </p>
              
              <div className="relative w-full h-[400px] rounded-card overflow-hidden mb-12">
                <Image
                  src="/placeholder-hero.jpg"
                  alt="Manakatha Events Luxury Celebration"
                  fill
                  className="object-cover"
                />
              </div>

              <h3 className="font-serif text-h3 mb-4">Our Vision</h3>
              <p className="text-body text-muted/80 leading-relaxed mb-8">
                To transform every celebration into an unforgettable story — one that reflects your personality, honors your traditions, and creates memories that last a lifetime.
              </p>

              <h3 className="font-serif text-h3 mb-4">Experience That Matters</h3>
              <p className="text-body text-muted/80 leading-relaxed mb-8">
                With years of expertise curating seamless events for discerning clients across premium destinations, we&apos;ve mastered the art of turning dreams into reality. From intimate gatherings to grand celebrations, our team brings precision, creativity, and passion to every project.
              </p>

              <h3 className="font-serif text-h3 mb-4">What Sets Us Apart</h3>
              <p className="text-body text-muted/80 leading-relaxed mb-8">
                Creative storytelling through innovative design, breathtaking decor, and flawless execution. We don&apos;t just plan events — we craft experiences that resonate with emotion and elegance.
              </p>

              <h3 className="font-serif text-h3 mb-4">Portfolio Highlights</h3>
              <p className="text-body text-muted/80 leading-relaxed">
                Every event we create is a unique masterpiece, reflecting the dreams and personalities of our clients. From royal palace weddings to modern luxury celebrations, our work speaks for itself.
              </p>
            </div>
            
            {/* Direct Contact Alternatives */}
            <div className="p-8 bg-secondary/10 border border-secondary/20 rounded-card mb-8">
              <h4 className="font-serif text-h4 mb-4">Direct Contact</h4>
              <p className="text-small text-muted/80 mb-6">Prefer to reach out directly? Send us an email or message us on WhatsApp. Our concierge team responds within 24 hours.</p>
              <div className="flex flex-col gap-4">
                <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-3 text-body font-medium hover:text-primary transition-colors">
                  <Mail className="text-secondary" /> {siteConfig.contact.email}
                </a>
                <a 
                  href={`https://wa.me/${siteConfig.contact.whatsapp.number}?text=Hello%20Manakatha%20Team!%20I%20would%20like%20to%20discuss%20planning%20my%20wedding.`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-body font-medium hover:text-primary transition-colors"
                >
                  <MessageCircle className="text-secondary" /> WhatsApp Concierge
                </a>
              </div>
            </div>

            {/* Office Locations */}
            <div className="mb-8">
              <h4 className="font-serif text-h4 mb-6">Our Offices</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 border border-secondary/20 rounded-card">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin size={18} className="text-secondary" />
                    <h5 className="font-medium text-foreground">Hyderabad</h5>
                  </div>
                  <p className="text-small text-muted/80 mb-4 pl-7">Banjara Hills, Hyderabad<br/>Telangana, India</p>
                  <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="text-caption font-medium text-primary uppercase tracking-widest pl-7 hover:underline">Get Directions &rarr;</a>
                </div>
                <div className="p-6 border border-secondary/20 rounded-card">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin size={18} className="text-secondary" />
                    <h5 className="font-medium text-foreground">Udaipur</h5>
                  </div>
                  <p className="text-small text-muted/80 mb-4 pl-7">Fateh Sagar Lake Road<br/>Udaipur, Rajasthan, India</p>
                  <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="text-caption font-medium text-primary uppercase tracking-widest pl-7 hover:underline">Get Directions &rarr;</a>
                </div>
              </div>
            </div>

          </div>
          
          {/* Right Column: Sticky Form */}
          <div className="flex-1 lg:w-5/12" id="contact">
            <div className="sticky top-32">
              <div className="bg-card rounded-card shadow-2xl overflow-hidden border border-secondary/20">
                {/* Embed Inquiry Form */}
                <InquiryForm />
              </div>
            </div>
          </div>
        </div>
      </Container>
      
      {/* Testimonials */}
      <section className="py-section-md bg-secondary/5 border-y border-secondary/20">
        <Container>
          <div className="text-center mb-8">
            <span className="text-small uppercase tracking-widest text-primary font-medium block mb-3">
              Words of Love
            </span>
            <h2 className="text-h3 md:text-h2 font-serif text-foreground">
              Client Testimonials
            </h2>
          </div>
          <TestimonialsCarousel />
        </Container>
      </section>

      {/* FAQ section reusing from Phase 6 */}
      <FAQ />

    </main>
  );
}
