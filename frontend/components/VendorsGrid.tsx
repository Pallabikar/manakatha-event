"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, MapPin, SlidersHorizontal, X, Star } from "lucide-react";
import { vendors } from "@/content/vendors";

const categories = [
  "All", 
  "Decor", 
  "Photography", 
  "Videography", 
  "Catering", 
  "Makeup & Hair", 
  "Choreography", 
  "Entertainment", 
  "Logistics"
];

export default function VendorsGrid() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  const filteredVendors = useMemo(() => {
    return vendors.filter(vendor => {
      return activeCategory === "All" || vendor.category === activeCategory;
    });
  }, [activeCategory]);

  const FilterContent = () => (
    <div className="flex flex-col gap-8">
      <div>
        <h4 className="text-small uppercase tracking-widest text-muted/80 font-medium mb-4">Vendor Category</h4>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full border transition-all text-small ${
                activeCategory === cat 
                  ? "bg-primary border-primary text-white" 
                  : "bg-transparent border-secondary/40 text-foreground hover:border-primary/50"
              }`}
            >
              {cat}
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
            Filters {activeCategory !== "All" && "(Active)"}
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
                  Show {filteredVendors.length} Vendors
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Animated Grid */}
        <div className="lg:col-span-3">
          <p className="text-small text-muted/80 mb-6 font-medium uppercase tracking-widest">Showing {filteredVendors.length} Vendors</p>
          
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredVendors.map((vendor) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  key={vendor.slug}
                >
                  <Link 
                    href={`/vendors/${vendor.slug}`}
                    className="group flex flex-col h-full rounded-card overflow-hidden bg-card border border-secondary/20 shadow-sm hover:shadow-xl transition-all"
                  >
                    <div className="relative h-[250px] overflow-hidden">
                      <Image
                        src={vendor.images[0]}
                        alt={`[PLACEHOLDER] ${vendor.name}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute top-4 left-4 z-10 flex gap-2">
                        <span className="bg-black/60 backdrop-blur-md text-white text-caption uppercase tracking-wider px-3 py-1 rounded-full border border-white/20">
                          {vendor.category}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex flex-col flex-1 p-6">
                      <h3 className="font-serif text-h4 mb-2 text-foreground">{vendor.name}</h3>
                      <p className="text-small text-muted/80 mb-6 line-clamp-2">{vendor.tagline}</p>
                      
                      <div className="mt-auto border-t border-secondary/20 pt-4 mb-6">
                        <p className="text-caption text-muted/80 uppercase tracking-widest mb-2">Destinations Served</p>
                        <div className="flex flex-wrap gap-2">
                          {vendor.citiesServed.map(city => (
                            <span key={city} className="flex items-center gap-1 text-xs font-medium text-primary bg-primary/5 px-2 py-1 rounded">
                              <MapPin size={12} /> {city}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div className="inline-flex items-center justify-between w-full text-button font-medium text-primary group-hover:text-primary-hover transition-colors">
                        View Profile
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          
          {filteredVendors.length === 0 && (
            <div className="py-24 text-center">
              <p className="text-h5 font-serif text-muted/80 mb-4">No vendors match your exact criteria.</p>
              <button 
                onClick={() => setActiveCategory("All")}
                className="text-primary font-medium hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
