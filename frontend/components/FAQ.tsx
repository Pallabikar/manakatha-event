"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/Container";

const faqs = [
  {
    q: "How far in advance should we start planning our destination wedding?",
    a: "We recommend starting 9-12 months in advance. This gives us ample time to secure the best venues, negotiate favorable rates, and ensure all your preferred top-tier vendors are available for your exact dates."
  },
  {
    q: "What is the typical budget for a luxury destination wedding?",
    a: "Budgets vary widely based on destination, guest count, and the level of bespoke experiences desired. Our luxury events typically start around ₹50L, but we tailor every proposal to your specific vision and priorities."
  },
  {
    q: "Do you handle guest travel and accommodation logistics?",
    a: "Yes, absolutely. Our dedicated logistics team manages everything from airport transfers to hotel check-ins, ensuring your guests experience seamless, VIP hospitality from the moment they land."
  },
  {
    q: "Can you help us choose a destination if we are undecided?",
    a: "That is our specialty! During the 'Discover' phase, we present you with curated destination portfolios based on your vibe, guest demographics, and weather preferences, helping you find the perfect backdrop for your story."
  },
  {
    q: "Are we required to use your recommended vendors?",
    a: "While we highly recommend our curated network of trusted partners for guaranteed quality, we are entirely flexible and happy to collaborate with any specific vendors you hold dear to your heart."
  },
  {
    q: "Will someone from your team be on-site during the wedding?",
    a: "Always. Your dedicated planning team, along with our shadow coordinators, will be on the ground coordinating every minute detail so you can focus entirely on celebrating with your loved ones."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // Generate JSON-LD for SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <section className="py-section-lg bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Container className="max-w-4xl">
        <div className="text-center mb-16">
          <span className="text-small uppercase tracking-widest text-primary font-medium block mb-3">
            Chapter 7
          </span>
          <h2 className="text-h2 md:text-h1 font-serif text-foreground">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            
            return (
              <div 
                key={index} 
                className={`border rounded-card transition-colors duration-300 overflow-hidden ${isOpen ? 'border-primary bg-primary/5' : 'border-secondary/30 bg-card hover:border-primary/50'}`}
              >
                <button
                  className="w-full text-left p-6 md:p-8 flex justify-between items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                >
                  <h3 className="font-serif text-h5 md:text-h4 text-foreground pr-8">{faq.q}</h3>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0 text-primary"
                  >
                    <ChevronDown size={24} />
                  </motion.div>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 md:px-8 pb-6 md:pb-8 text-body text-muted/80">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
