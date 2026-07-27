import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { venues } from "@/content/venues";
import { destinations } from "@/content/destinations";
import { Container } from "@/components/ui/Container";
import InquiryForm from "@/components/InquiryForm";
import VenueGallery from "@/components/VenueGallery";
import { Users, MapPin, Sparkles, CheckCircle2, ChevronRight } from "lucide-react";

export async function generateStaticParams() {
  return venues.map((v) => ({
    slug: v.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const venue = venues.find((v) => v.slug === params.slug);
  if (!venue) return {};
  
  const destName = destinations.find(d => d.slug === venue.destinationSlug)?.name || venue.destinationSlug;

  return {
    title: `${venue.name}, ${destName} | Manakatha Events`,
    description: venue.description,
  };
}

export default function VenueDetail({ params }: { params: { slug: string } }) {
  const venue = venues.find((v) => v.slug === params.slug);
  
  if (!venue) {
    notFound();
  }

  const dest = destinations.find(d => d.slug === venue.destinationSlug);
  const destName = dest?.name || venue.destinationSlug;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": venue.name,
    "image": venue.images[0],
    "description": venue.description,
    "priceRange": venue.startingPrice,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": destName,
      "addressRegion": dest?.region || ""
    }
  };

  const includedItems = [
    "Exclusive venue buyout for 2 days",
    "Bespoke decor & floral design",
    "Gourmet catering and custom menus",
    "Full-service wedding coordination",
    "Hospitality desk and guest management",
    "Entertainment and choreography assistance"
  ];

  return (
    <main className="bg-background pt-24 md:pt-32 pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      
      <Container>
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-small text-muted/80 uppercase tracking-widest mb-8 font-medium">
          <Link href="/venues" className="hover:text-primary transition-colors">Venues</Link>
          <ChevronRight size={14} />
          <Link href={`/destinations/${venue.destinationSlug}`} className="hover:text-primary transition-colors">{destName}</Link>
          <ChevronRight size={14} />
          <span className="text-foreground">{venue.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-16">
          {/* Left Column: Gallery */}
          <div className="lg:col-span-7">
            <VenueGallery images={venue.images} />
          </div>

          {/* Right Column: Details */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex items-center gap-2 mb-4 text-muted/80">
              <MapPin size={18} className="text-secondary" />
              <Link href={`/destinations/${venue.destinationSlug}`} className="text-small font-medium tracking-wide uppercase hover:text-primary transition-colors underline-offset-4 hover:underline">
                {destName}
              </Link>
            </div>
            
            <h1 className="text-h2 md:text-h1 font-serif mb-6 text-foreground">{venue.name}</h1>
            
            <div className="flex flex-wrap gap-4 mb-8">
              <div className="flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-full border border-secondary/20">
                <Users size={16} className="text-primary"/>
                <span className="text-small font-medium">Up to {venue.maxGuests} Guests</span>
              </div>
              <div className="flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-full border border-secondary/20">
                <Sparkles size={16} className="text-primary"/>
                <span className="text-small font-medium">{venue.type} Venue</span>
              </div>
            </div>

            <p className="text-body text-muted/80 leading-relaxed mb-8">
              {venue.description}
            </p>

            <div className="p-6 bg-secondary/10 border border-secondary/20 rounded-card mb-8">
              <p className="text-small uppercase tracking-widest text-muted/80 font-medium mb-1">Estimated Starting Price</p>
              <p className="text-h3 font-serif text-primary">{venue.startingPrice}</p>
              <p className="text-caption text-muted/80 mt-2">* Pricing varies heavily based on season, guest count, and specific decor requirements. Contact us for a bespoke quote.</p>
            </div>

            {/* Scroll down to form CTA */}
            <a 
              href="#enquire"
              className="inline-flex w-full items-center justify-center gap-2 rounded-button bg-primary px-8 py-4 text-button font-medium text-white hover:bg-primary-hover transition-colors text-center"
            >
              Enquire About This Venue
            </a>
          </div>
        </div>

        {/* What's Included */}
        <div className="mb-24 pt-16 border-t border-secondary/20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-h3 font-serif mb-6">The Manakatha Experience</h2>
              <p className="text-body text-muted/80 leading-relaxed mb-8">
                When you book {venue.name} through us, you aren&apos;t just securing a venue. You are securing a team of dedicated planning specialists committed to bringing your exact vision to life.
              </p>
            </div>
            <div>
              <h3 className="text-h5 font-serif mb-6">What&apos;s typically included:</h3>
              <ul className="flex flex-col gap-4">
                {includedItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 size={20} className="text-primary shrink-0 mt-0.5" />
                    <span className="text-body text-muted/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
      
      {/* Form Section mapped to the CTA anchor */}
      <div id="enquire">
        <InquiryForm initialDestination={`${venue.name} (${destName})`} />
      </div>
    </main>
  );
}
