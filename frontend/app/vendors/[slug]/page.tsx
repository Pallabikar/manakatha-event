import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { vendors } from "@/content/vendors";
import { Container } from "@/components/ui/Container";
import InquiryForm from "@/components/InquiryForm";
import VenueGallery from "@/components/VenueGallery";
import { MapPin, Briefcase, ChevronRight } from "lucide-react";

export async function generateStaticParams() {
  return vendors.map((v) => ({
    slug: v.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const vendor = vendors.find((v) => v.slug === params.slug);
  if (!vendor) return {};
  
  return {
    title: `${vendor.name} | ${vendor.category} | Manakatha Events`,
    description: vendor.description,
  };
}

export default function VendorDetail({ params }: { params: { slug: string } }) {
  const vendor = vendors.find((v) => v.slug === params.slug);
  
  if (!vendor) {
    notFound();
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": vendor.name,
    "image": vendor.images[0],
    "description": vendor.description,
    "category": vendor.category,
    "areaServed": vendor.citiesServed
  };

  return (
    <main className="bg-background pt-24 md:pt-32 pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      
      <Container>
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-small text-muted/80 uppercase tracking-widest mb-8 font-medium">
          <Link href="/vendors" className="hover:text-primary transition-colors">Vendors</Link>
          <ChevronRight size={14} />
          <span className="text-foreground">{vendor.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-16">
          {/* Left Column: Gallery */}
          <div className="lg:col-span-7">
            <VenueGallery images={vendor.images} />
          </div>

          {/* Right Column: Details */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex items-center gap-2 mb-4 text-muted/80">
              <Briefcase size={18} className="text-secondary" />
              <span className="text-small font-medium tracking-wide uppercase">{vendor.category}</span>
            </div>
            
            <h1 className="text-h2 md:text-h1 font-serif mb-4 text-foreground">{vendor.name}</h1>
            <p className="text-h5 font-serif text-muted/80 mb-8 italic">&quot;{vendor.tagline}&quot;</p>

            <p className="text-body text-muted/80 leading-relaxed mb-8">
              {vendor.description}
            </p>

            <div className="p-6 bg-secondary/10 border border-secondary/20 rounded-card mb-8">
              <p className="text-small uppercase tracking-widest text-muted/80 font-medium mb-3">Destinations Served</p>
              <div className="flex flex-wrap gap-2">
                {vendor.citiesServed.map(city => (
                  <span key={city} className="flex items-center gap-1 text-small font-medium text-foreground bg-background px-3 py-1.5 rounded border border-secondary/30">
                    <MapPin size={14} className="text-primary"/> {city}
                  </span>
                ))}
              </div>
            </div>

            {/* Scroll down to form CTA */}
            <a 
              href="#enquire"
              className="inline-flex w-full items-center justify-center gap-2 rounded-button bg-primary px-8 py-4 text-button font-medium text-white hover:bg-primary-hover transition-colors text-center"
            >
              Enquire About {vendor.name}
            </a>
          </div>
        </div>
      </Container>
      
      {/* Form Section mapped to the CTA anchor */}
      <div id="enquire">
        <InquiryForm initialDestination={`${vendor.name} (${vendor.category})`} />
      </div>
    </main>
  );
}
