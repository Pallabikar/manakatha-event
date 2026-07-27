import React from "react";
import { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import ServicesTimeline from "@/components/ServicesTimeline";
import InquiryForm from "@/components/InquiryForm";
import PageHero from "@/components/PageHero";
import BackButton from "@/components/BackButton";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Our Services | Manakatha Events",
  description: "Discover our comprehensive destination wedding planning services. From vendor coordination to on-ground execution, we orchestrate perfection.",
};

const planningOptions = [
  {
    step: "1",
    title: "Full Wedding Planning",
    description: "Comprehensive concept-to-completion management. From the initial brainstorming session to the final farewell, we handle every detail with precision and creativity. Perfect for couples who want a completely hands-off, stress-free experience."
  },
  {
    step: "2",
    title: "Partial Planning",
    description: "Targeted support for specific elements like decor, coordination, or design. Ideal for couples who have some aspects covered but need expert guidance in key areas to bring their vision together seamlessly."
  },
  {
    step: "3",
    title: "On-the-Day Coordination",
    description: "Flawless execution on your event day. Our experienced team ensures every element runs smoothly, managing vendors, timelines, and logistics so you can be fully present in your celebration without any worries."
  },
  {
    step: "4",
    title: "Customized Packages",
    description: "Bespoke solutions designed around your specific needs and budget. We work closely with you to create a service package that aligns perfectly with your priorities, ensuring exceptional value and results."
  }
];

const coreServices = [
  {
    image: "/service-1.jpeg",
    title: "Destination Weddings",
    desc: "Creating unforgettable experiences in dream locations worldwide."
  },
  {
    image: "/service-2.jpeg",
    title: "Event Concept & Design",
    desc: "Transforming visions into stunning visual narratives."
  },
  {
    image: "/service-3.jpeg",
    title: "Decor & Styling",
    desc: "Signature aesthetics that captivate and inspire."
  },
  {
    image: "/service-4.jpeg",
    title: "Venue Management",
    desc: "Perfect spaces for your perfect moments."
  },
  {
    image: "/service-5.jpeg",
    title: "Artist & Entertainment",
    desc: "Curating performances that elevate your celebration."
  },
  {
    image: "/service-6.jpeg",
    title: "Bridal Makeup & Grooming",
    desc: "Expert styling for your most beautiful day."
  },
  {
    image: "/service-7.jpeg",
    title: "Photography & Videography",
    desc: "Preserving your precious memories artistically."
  },
  {
    image: "/service-8.jpeg",
    title: "F&B & Catering",
    desc: "Culinary excellence that delights every palate."
  }
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen pb-0 bg-background">
      <PageHero 
        headline="Crafting Moments. Creating Magic."
        imageSrc="/placeholder-hero-6.jpg"
        altText="Services by Manakatha Events"
      />
      
      <Container>
        <BackButton />
        
        {/* Intro */}
        <div className="max-w-3xl mb-16 mt-6 mx-auto text-center">
          <SectionHeading 
            title="Our Services" 
            subtitle="Tailored to your dreams"
            className="mb-6"
          />
          <p className="text-body md:text-h5 font-serif text-muted/90 leading-relaxed text-balance">
            A flawless destination wedding is a symphony of a thousand moving parts. We don&apos;t just plan events; we architect experiences. From the initial spark of design inspiration to the final departure of your guests, explore how we craft perfection across every phase of your journey.
          </p>
        </div>

        {/* Flexible Planning Options */}
        <section className="mb-24">
          <div className="text-center mb-12">
            <span className="text-small uppercase tracking-widest text-primary font-medium block mb-3">
              Options
            </span>
            <h2 className="text-h3 md:text-h2 font-serif text-foreground">
              Flexible Planning Options Tailored to Your Needs
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {planningOptions.map((opt) => (
              <div 
                key={opt.step} 
                className="bg-card border border-secondary/20 p-8 rounded-card shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
              >
                <div className="absolute top-4 right-6 font-serif text-h1 text-secondary/15 select-none font-bold">
                  0{opt.step}
                </div>
                <h3 className="font-serif text-h4 text-primary mb-3 relative z-10">{opt.title}</h3>
                <p className="text-body text-muted/80 leading-relaxed relative z-10">{opt.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* The Core Services Grid */}
        <section className="mb-24 pt-16 border-t border-secondary/20">
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <span className="text-small uppercase tracking-widest text-primary font-medium block mb-3">
              Capabilities
            </span>
            <h2 className="text-h3 md:text-h2 font-serif text-foreground mb-4">
              Our Core Services
            </h2>
            <h3 className="font-serif text-h4 text-primary mb-3">
              End-to-End Wedding & Event Planning
            </h3>
            <p className="text-body text-muted-foreground leading-relaxed">
              From the first spark of an idea to the final farewell, we handle every aspect of your celebration with meticulous attention to detail and creative flair.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {coreServices.map((service, index) => (
              <div 
                key={index} 
                className="bg-card border border-secondary/10 hover:border-primary/30 p-8 rounded-card shadow-sm hover:shadow-lg transition-all flex flex-col items-center text-center gap-4"
              >
                <div className="relative w-28 h-28 rounded-full overflow-hidden border-2 border-secondary shadow-md">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="112px"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <h3 className="font-serif text-h5 text-foreground">{service.title}</h3>
                <p className="text-small text-muted/80 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Timeline Chapters */}
        <section className="mb-24 pt-16 border-t border-secondary/20">
          <div className="text-center mb-6">
            <span className="text-small uppercase tracking-widest text-primary font-medium block mb-3">
              Timeline
            </span>
            <h2 className="text-h3 md:text-h2 font-serif text-foreground">
              Our Planning Process
            </h2>
          </div>
          <ServicesTimeline />
        </section>

      </Container>
      
      {/* Closing CTA */}
      <InquiryForm />
    </main>
  );
}
