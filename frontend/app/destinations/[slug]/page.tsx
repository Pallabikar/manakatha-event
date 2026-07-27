import React from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { destinations } from "@/content/destinations";
import { venues } from "@/content/venues";
import { Container } from "@/components/ui/Container";
import InquiryForm from "@/components/InquiryForm";
import { Users, Sparkles, MapPin } from "lucide-react";

export async function generateStaticParams() {
  return destinations.map((dest) => ({
    slug: dest.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const dest = destinations.find((d) => d.slug === params.slug);
  if (!dest) return {};

  return {
    title: `Destination Wedding in ${dest.name} | Manakatha Events`,
    description: dest.description,
  };
}

export default function DestinationDetail({ params }: { params: { slug: string } }) {
  const dest = destinations.find((d) => d.slug === params.slug);
  
  if (!dest) {
    notFound();
  }

  const destVenues = venues.filter(v => v.destinationSlug === dest.slug);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Event",
    "name": `Destination Wedding Planning in ${dest.name}`,
    "image": dest.image,
    "description": dest.description,
    "location": {
      "@type": "Place",
      "name": dest.name,
      "address": {
        "@type": "PostalAddress",
        "addressLocality": dest.name,
        "addressRegion": dest.region
      }
    }
  };

  return (
    <main className="bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      {/* Full-bleed hero */}
      <section className="relative h-[70vh] w-full min-h-[500px]">
        <Image
          src={dest.image}
          alt={`[PLACEHOLDER] ${dest.name}`}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16 lg:p-24 text-white max-w-7xl mx-auto w-full">
          <div className="flex items-center gap-2 mb-4 text-white/90">
            <MapPin size={20} className="text-secondary" />
            <span className="text-body font-medium uppercase tracking-widest">{dest.region}</span>
          </div>
          <h1 className="text-h1 font-serif mb-4">{dest.name}</h1>
          <p className="text-h5 text-white/90 max-w-3xl">{dest.hook}</p>
        </div>
      </section>

      {/* Narrative Intro & Best For */}
      <section className="py-section-sm bg-background">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <p className="text-body md:text-h5 font-serif text-muted/90 leading-relaxed first-letter:text-6xl first-letter:font-bold first-letter:text-primary first-letter:float-left first-letter:mr-3 first-letter:mt-2">
                {dest.description}
              </p>
            </div>
            <div className="bg-secondary/10 p-8 rounded-card border border-secondary/20 h-fit">
              <h3 className="font-serif text-h4 mb-6">Best For</h3>
              <div className="flex flex-col gap-6">
                <div className="flex items-start gap-4">
                  <Sparkles className="text-primary mt-1" size={24} />
                  <div>
                    <p className="font-medium text-foreground mb-1">Wedding Styles</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {dest.bestFor.map(style => (
                        <span key={style} className="text-small bg-background px-3 py-1 rounded-full border border-secondary/30 text-muted/80">{style}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Users className="text-primary mt-1" size={24} />
                  <div>
                    <p className="font-medium text-foreground mb-1">Guest Count</p>
                    <p className="text-small text-muted/80">Typically 50 - 500+ guests depending on venue</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Venues */}
      {destVenues.length > 0 && (
        <section className="py-section-sm bg-secondary/10 border-y border-secondary/20">
          <Container>
            <div className="mb-12">
              <span className="text-small uppercase tracking-widest text-primary font-medium block mb-3">
                Curated Locations
              </span>
              <h2 className="text-h2 font-serif text-foreground">Popular Venues in {dest.name}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {destVenues.map((venue, i) => (
                <div key={i} className="group rounded-card overflow-hidden bg-card border border-secondary/20 shadow-sm hover:shadow-xl transition-all">
                  <div className="relative h-64 overflow-hidden">
                    <Image src={venue.images[0]} alt={`[PLACEHOLDER] ${venue.name}`} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-h4 mb-3">{venue.name}</h3>
                    <div className="flex flex-wrap items-center gap-4 text-small text-muted/80">
                      <span className="flex items-center gap-1"><Users size={14}/> Max {venue.maxGuests} guests</span>
                      <span className="flex items-center gap-1"><Sparkles size={14}/> {venue.type}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* CTA / Inquiry Form */}
      <InquiryForm initialDestination={dest.name} />
    </main>
  );
}
