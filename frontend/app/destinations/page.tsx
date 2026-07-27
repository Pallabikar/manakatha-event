import React, { Suspense } from "react";
import { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import BackButton from "@/components/BackButton";
import DestinationsGrid from "@/components/DestinationsGrid";
import DestinationsHero from "@/components/DestinationsHero";
import InquiryForm from "@/components/InquiryForm";
import { ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Destination Weddings | Manakatha Events",
  description: "Discover our curated portfolio of exclusive luxury wedding destinations across India and internationally. Find the perfect backdrop for your love story.",
};

const faqs = [
  {
    question: "How do we select the perfect wedding destination?",
    answer: "We recommend deciding on the aesthetic 'vibe' first (regal palace, beach escape, modern city, etc.) and matching it with guest capacity and transport accessibility. Our experts guide you through property virtual tours and site visits to find your ideal fit."
  },
  {
    question: "How long in advance should we start planning a destination wedding?",
    answer: "A lead time of 9 to 12 months is highly recommended. This allows sufficient time to lock in prime dates at luxury venues, negotiate bulk room rates, secure permits, and give your guests ample time to plan their travel arrangements."
  },
  {
    question: "Do you coordinate local logistics and guest hospitality?",
    answer: "Yes. We manage end-to-end guest logistics, including airport transfers, hospitality desks at properties, RSVP tracking, custom welcome hampers, and scheduling multi-day itinerary events like local tours and sightseeing."
  },
  {
    question: "Do you work with local vendors or bring your own?",
    answer: "We employ a hybrid approach. We have trusted, premium local partnerships in each destination to guarantee smooth execution. However, for specialized decor elements, makeup, or catering preferences, we frequently coordinate with premier national/international vendors."
  }
];

const valueProps = [
  {
    title: "Unified Command",
    description: "A single, dedicated team directly managing planning, custom design, vendor logistics, and on-ground coordination."
  },
  {
    title: "Strategic Venue Curation",
    description: "Shortlisting locations based on seasonal climate logic, guest comfort parameters, and transparent cost tradeoffs."
  },
  {
    title: "Artisan Partner Alliance",
    description: "Direct coordination with high-tier vendor partners specifically aligned to your theme and venue constraints."
  },
  {
    title: "Absolute Budget Clarity",
    description: "Clear financial blueprints detailing baseline expenses, customized additions, and optional upgrades."
  }
];

const planningSteps = [
  {
    step: "Step 01",
    title: "Defining the Vibe & Scope",
    description: "We align on your design aesthetic, event priorities, and projected guest headcount to set a realistic baseline."
  },
  {
    step: "Step 02",
    title: "Venue Curation & Shortlist",
    description: "We present handpicked property options matching seasonal suitability, travel logistics, and your target budget."
  },
  {
    step: "Step 03",
    title: "Financial Blueprinting",
    description: "We map out a comprehensive budget breakdown distinguishing core inclusions, upgrades, and optional variables."
  },
  {
    step: "Step 04",
    title: "Design & Vendor Locking",
    description: "We source and secure the perfect partners for floral styling, catering, entertainment, and photography."
  },
  {
    step: "Step 05",
    title: "Travel & Guest Logistics",
    description: "Our hospitality team coordinates room block allocation, guest transit logistics, and localized itinerary schedules."
  },
  {
    step: "Step 06",
    title: "Masterful Execution",
    description: "We run the entire setup, scheduling, and day-of execution on-site so you can fully enjoy your wedding."
  }
];

export default function DestinationsListPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Dynamic slideshow hero with booking search overlay */}
      <Suspense fallback={<div className="min-h-[90svh] w-full bg-primary flex items-center justify-center font-serif text-white">Loading hero...</div>}>
        <DestinationsHero />
      </Suspense>

      <Container className="py-12">
        <BackButton />
        
        {/* Intro Section */}
        <div className="max-w-3xl mb-16 mt-6">
          <span className="text-small uppercase tracking-widest text-primary font-medium block mb-3">
            Handpicked Backdrops
          </span>
          <h2 className="text-h2 font-serif text-foreground mb-4 leading-tight">
            Every destination writes a different chapter.
          </h2>
          <p className="text-body text-muted/90 leading-relaxed">
            From the royal palaces of Rajasthan to the serene backwaters of Kerala and the pristine beaches of Bali, our curated portfolio of destinations offers the perfect canvas for your love story. Explore our handpicked locations and discover where your forever begins.
          </p>
        </div>

        {/* Section 1: Value Proposition (Exciting, not stressful) */}
        <section className="mb-24 bg-primary/5 border border-primary/10 p-8 md:p-12 rounded-card">
          <div className="max-w-3xl mb-10">
            <span className="text-small uppercase tracking-widest text-primary font-medium block mb-2">
              Our Planning Philosophy
            </span>
            <h2 className="text-h3 md:text-h2 font-serif text-foreground mb-4">
              Your Celebration Should Feel Exciting, Not Stressful
            </h2>
            <p className="text-body text-muted/80 leading-relaxed">
              Manakatha Events manages the complex logistics so you can live in the moments that define your story.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {valueProps.map((prop, idx) => (
              <div 
                key={idx} 
                className="bg-card border border-secondary/20 p-6 rounded-card shadow-sm flex flex-col gap-3"
              >
                <div className="w-8 h-8 rounded-full bg-secondary/15 flex items-center justify-center text-primary shrink-0">
                  <ShieldCheck size={18} className="text-primary" />
                </div>
                <h3 className="font-serif text-h5 text-foreground">{prop.title}</h3>
                <p className="text-small text-muted/80 leading-relaxed">{prop.description}</p>
              </div>
            ))}
          </div>

          <div className="border-t border-secondary/30 pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h4 className="font-serif text-h5 text-primary">One Collective Vision. One Master Plan. Zero Chaos.</h4>
              <p className="text-small text-muted/85">Share your guest list size and dream style, and we will formulate your options.</p>
            </div>
            <a 
              href="#inquiry" 
              className="bg-primary hover:bg-primary-hover text-white text-small uppercase tracking-wider font-semibold py-3 px-6 rounded-button border border-secondary transition-all shrink-0"
            >
              Get Started
            </a>
          </div>
        </section>

        {/* Browse Destinations Section */}
        <section className="mb-24 border-t border-secondary/20 pt-16">
          <div className="mb-12">
            <span className="text-small uppercase tracking-widest text-primary font-medium block mb-2">
              Portfolio
            </span>
            <h2 className="text-h3 md:text-h2 font-serif text-foreground">
              Explore Destinations
            </h2>
          </div>
          <Suspense fallback={<div className="h-[500px] flex items-center justify-center font-serif">Loading destinations...</div>}>
            <DestinationsGrid />
          </Suspense>
        </section>

        {/* Section 2: How Manakatha Plans Your Destination Wedding */}
        <section className="mb-24 pt-16 border-t border-secondary/20">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-small uppercase tracking-widest text-primary font-medium block mb-3">
              Process
            </span>
            <h2 className="text-h3 md:text-h2 font-serif text-foreground mb-4">
              How Manakatha Orchestrates Your Journey
            </h2>
            <p className="text-body text-muted/80 leading-relaxed">
              A structured, seamless, and fully transparent path from design blueprint to reality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {planningSteps.map((step, idx) => (
              <div 
                key={idx} 
                className="bg-card border border-secondary/10 hover:border-primary/30 p-8 rounded-card shadow-sm hover:shadow-md transition-all flex flex-col gap-4 relative overflow-hidden"
              >
                <div className="absolute top-4 right-6 font-serif text-h1 text-secondary/15 select-none font-bold">
                  {step.step.replace("Step ", "")}
                </div>
                <div>
                  <span className="text-caption text-primary uppercase tracking-widest font-bold block mb-1">
                    {step.step}
                  </span>
                  <h3 className="font-serif text-h4 text-foreground leading-snug">{step.title}</h3>
                </div>
                <p className="text-small text-muted/80 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs Section */}
        <section className="mb-24 pt-16 border-t border-secondary/20 max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-small uppercase tracking-widest text-primary font-medium block mb-3">
              Information
            </span>
            <h2 className="text-h3 md:text-h2 font-serif text-foreground">
              Frequently Asked Questions
            </h2>
          </div>
          
          <div className="flex flex-col gap-6">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="bg-card border border-secondary/20 p-6 rounded-card shadow-sm"
              >
                <h3 className="font-serif text-h5 text-primary mb-2 flex gap-3">
                  <span className="text-secondary">Q.</span>
                  {faq.question}
                </h3>
                <p className="text-body text-muted/80 leading-relaxed pl-6">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      </Container>

      {/* Closing CTA Booking Form */}
      <div id="inquiry">
        <InquiryForm />
      </div>
    </main>
  );
}
