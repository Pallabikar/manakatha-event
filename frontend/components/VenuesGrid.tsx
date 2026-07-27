"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, MapPin, Users, SlidersHorizontal, X } from "lucide-react";
import { venues } from "@/content/venues";
import { destinations } from "@/content/destinations";

const capacityRanges = [
  { label: "All", check: (c: number) => true },
  { label: "< 300 Guests", check: (c: number) => c < 300 },
  { label: "300 - 600 Guests", check: (c: number) => c >= 300 && c <= 600 },
  { label: "> 600 Guests", check: (c: number) => c > 600 },
];

const styles = ["All", "Heritage", "Beach", "Resort", "Hill", "International"];

export default function VenuesGrid() {
  const [activeDest, setActiveDest] = useState("All");
  const [activeCap, setActiveCap] = useState("All");
  const [activeStyle, setActiveStyle] = useState("All");
  
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Derive unique destinations from the venues data
  const destinationOptions = useMemo(() => {
    const destSlugs = Array.from(new Set(venues.map(v => v.destinationSlug)));
    const opts = destSlugs.map(slug => {
      const d = destinations.find(d => d.slug === slug);
      return d ? { label: d.name, value: slug } : { label: slug, value: slug };
    });
    return [{ label: "All", value: "All" }, ...opts];
  }, []);

  const filteredVenues = useMemo(() => {
    return venues.filter(venue => {
      const matchDest = activeDest === "All" || venue.destinationSlug === activeDest;
      const matchCap = capacityRanges.find(c => c.label === activeCap)?.check(venue.maxGuests);
      const matchStyle = activeStyle === "All" || venue.type === activeStyle;
      
      return matchDest && matchCap && matchStyle;
    });
  }, [activeDest, activeCap, activeStyle]);

  const FilterContent = () => (
    <div className="flex flex-col gap-8">
      {/* Destination Filter */}
      <div>
        <h4 className="text-small uppercase tracking-widest text-muted/80 font-medium mb-4">Destination</h4>
        <div className="flex flex-wrap gap-2">
          {destinationOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setActiveDest(opt.value)}
              className={`px-4 py-2 rounded-full border transition-all text-small ${
                activeDest === opt.value 
                  ? "bg-primary border-primary text-white" 
                  : "bg-transparent border-secondary/40 text-foreground hover:border-primary/50"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Style Filter */}
      <div>
        <h4 className="text-small uppercase tracking-widest text-muted/80 font-medium mb-4">Venue Style</h4>
        <div className="flex flex-wrap gap-2">
          {styles.map((style) => (
            <button
              key={style}
              onClick={() => setActiveStyle(style)}
              className={`px-4 py-2 rounded-full border transition-all text-small ${
                activeStyle === style 
                  ? "bg-primary border-primary text-white" 
                  : "bg-transparent border-secondary/40 text-foreground hover:border-primary/50"
              }`}
            >
              {style}
            </button>
          ))}
        </div>
      </div>

      {/* Capacity Filter */}
      <div>
        <h4 className="text-small uppercase tracking-widest text-muted/80 font-medium mb-4">Capacity</h4>
        <div className="flex flex-wrap gap-2">
          {capacityRanges.map((range) => (
            <button
              key={range.label}
              onClick={() => setActiveCap(range.label)}
              className={`px-4 py-2 rounded-full border transition-all text-small ${
                activeCap === range.label 
                  ? "bg-primary border-primary text-white" 
                  : "bg-transparent border-secondary/40 text-foreground hover:border-primary/50"
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="w-full relative">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        
        {/* Desktop Sidebar Filters */}
        <div className="hidden lg:block lg:col-span-1 border-r border-secondary/20 pr-8">
          <div className="sticky top-32">
            <FilterContent />
          </div>
        </div>

        {/* Mobile Filters Button */}
        <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
          <button 
            onClick={() => setIsMobileFiltersOpen(true)}
            className="bg-primary text-white px-6 py-3 rounded-full shadow-xl flex items-center gap-2 font-medium"
          >
            <SlidersHorizontal size={18} />
            Filters {(activeDest !== "All" || activeCap !== "All" || activeStyle !== "All") && "(Active)"}
          </button>
        </div>

        {/* Mobile Filters Slide-up Panel */}
        <AnimatePresence>
          {isMobileFiltersOpen && (
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-0 z-50 bg-background flex flex-col lg:hidden"
            >
              <div className="flex items-center justify-between p-6 border-b border-secondary/20 bg-background">
                <h3 className="font-serif text-h4">Filters</h3>
                <button onClick={() => setIsMobileFiltersOpen(false)} className="p-2 bg-secondary/10 rounded-full text-foreground">
                  <X size={24} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-6 pb-32">
                <FilterContent />
              </div>
              <div className="p-6 border-t border-secondary/20 bg-background absolute bottom-0 left-0 right-0">
                <button 
                  onClick={() => setIsMobileFiltersOpen(false)}
                  className="w-full bg-primary text-white py-4 rounded-button font-medium text-button"
                >
                  Show {filteredVenues.length} Venues
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Animated Grid */}
        <div className="lg:col-span-3">
          <p className="text-small text-muted/80 mb-6 font-medium uppercase tracking-widest">Showing {filteredVenues.length} Venues</p>
          
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredVenues.map((venue) => {
                const destName = destinations.find(d => d.slug === venue.destinationSlug)?.name || venue.destinationSlug;
                
                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4 }}
                    key={venue.slug}
                  >
                    <Link 
                      href={`/venues/${venue.slug}`}
                      className="group flex flex-col h-full rounded-card overflow-hidden bg-card border border-secondary/20 shadow-sm hover:shadow-xl transition-all"
                    >
                      <div className="relative h-[300px] overflow-hidden">
                        <Image
                          src={venue.images[0]}
                          alt={`[PLACEHOLDER] ${venue.name}`}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute top-4 left-4 z-10 flex gap-2">
                          <span className="bg-black/60 backdrop-blur-md text-white text-caption uppercase tracking-wider px-3 py-1 rounded-full border border-white/20">
                            {venue.type}
                          </span>
                        </div>
                      </div>
                      
                      <div className="flex flex-col flex-1 p-6">
                        <div className="flex items-center gap-2 mb-3 text-muted/80">
                          <MapPin size={16} className="text-secondary" />
                          <span className="text-small font-medium tracking-wide uppercase">{destName}</span>
                        </div>
                        
                        <h3 className="font-serif text-h4 mb-4 text-foreground">{venue.name}</h3>
                        
                        <div className="grid grid-cols-2 gap-4 mb-6 mt-auto border-t border-secondary/20 pt-4">
                          <div>
                            <p className="text-caption text-muted/80 uppercase tracking-widest mb-1">Capacity</p>
                            <p className="text-small font-medium flex items-center gap-2">
                              <Users size={14} className="text-primary"/> Up to {venue.maxGuests}
                            </p>
                          </div>
                          <div>
                            <p className="text-caption text-muted/80 uppercase tracking-widest mb-1">Starting Price</p>
                            <p className="text-small font-medium text-primary">{venue.startingPrice}</p>
                          </div>
                        </div>
                        
                        <div className="inline-flex items-center justify-between w-full text-button font-medium text-primary group-hover:text-primary-hover transition-colors">
                          View Price & Details
                          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
          
          {filteredVenues.length === 0 && (
            <div className="py-24 text-center">
              <p className="text-h5 font-serif text-muted/80 mb-4">No venues match your exact criteria.</p>
              <button 
                onClick={() => { setActiveDest("All"); setActiveCap("All"); setActiveStyle("All"); }}
                className="text-primary font-medium hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
