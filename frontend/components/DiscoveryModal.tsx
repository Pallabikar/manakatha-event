"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, ArrowRight, Star, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import InquiryModal from "./InquiryModal";

// Budget Logic Engine
const getBudgetEstimate = (style: string, guests: string) => {
  let baseMin = 0;
  let baseMax = 0;
  let guestMultiplier = 1;

  if (guests === "50-100") guestMultiplier = 1;
  if (guests === "100-250") guestMultiplier = 1.8;
  if (guests === "250-500") guestMultiplier = 3;
  if (guests === "500+") guestMultiplier = 5;

  switch (style) {
    case "Beach":
      baseMin = 20; baseMax = 35; break;
    case "Heritage":
      baseMin = 30; baseMax = 50; break;
    case "Resort":
      baseMin = 25; baseMax = 40; break;
    case "Hill Station":
      baseMin = 22; baseMax = 38; break;
    case "International":
      baseMin = 45; baseMax = 80; break;
    default:
      baseMin = 25; baseMax = 45;
  }

  const min = Math.round(baseMin * guestMultiplier);
  const max = Math.round(baseMax * guestMultiplier);

  // If it goes over 100 Lakhs, convert to Crores
  const formatCurrency = (val: number) => {
    if (val >= 100) return `₹${(val / 100).toFixed(1)}Cr`;
    return `₹${val}L`;
  };

  return `${formatCurrency(min)} - ${formatCurrency(max)}`;
};

export default function DiscoveryModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"venues" | "matchmaker">("venues");

  // Form states for Matchmaker
  const [selectedStyle, setSelectedStyle] = useState("Beach");
  const [selectedGuests, setSelectedGuests] = useState("100-250");

  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);

  useEffect(() => {
    // Auto-open after a slight delay so page transitions can finish first
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  if (!isOpen) return null;

  return (
    <>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/40 backdrop-blur-md"
            onClick={() => setIsOpen(false)}
          />

          {/* Modal Container */}
          <motion.div
            className="relative z-10 w-full max-w-5xl rounded-card overflow-hidden bg-background border border-white/20 shadow-2xl flex flex-col max-h-[90vh]"
            initial={{ scale: 0.95, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 20, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} // Snappy cinematic ease
          >
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 z-50 p-2 rounded-full bg-black/10 hover:bg-black/20 text-foreground transition-colors"
            >
              <X size={24} />
            </button>

            {/* Tab Navigation */}
            <div className="flex justify-center pt-8 pb-4 bg-secondary/5 relative z-20 border-b border-primary/10">
              <div className="inline-flex rounded-full bg-black/5 p-1 border border-black/5">
                <button
                  onClick={() => setActiveTab("venues")}
                  className={`px-6 py-2.5 rounded-full text-small font-medium transition-all duration-300 ${
                    activeTab === "venues"
                      ? "bg-primary text-white shadow-md"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Featured Venues
                </button>
                <button
                  onClick={() => setActiveTab("matchmaker")}
                  className={`px-6 py-2.5 rounded-full text-small font-medium transition-all duration-300 ${
                    activeTab === "matchmaker"
                      ? "bg-primary text-white shadow-md"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Style Matchmaker
                </button>
              </div>
            </div>

            {/* Content Area */}
            <div className="relative flex-1 overflow-y-auto">
              <AnimatePresence mode="wait">
                {activeTab === "venues" && (
                  <motion.div
                    key="venues"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col md:flex-row w-full h-full"
                  >
                    {/* Left Side: Copy & Stats */}
                    <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                      <h2 className="text-h3 md:text-h2 font-serif text-foreground mb-4 leading-tight">
                        Venues that plan weddings, <br/>
                        <span className="text-primary italic">not just host them.</span>
                      </h2>
                      <p className="text-body text-muted-foreground mb-10 max-w-md">
                        From bespoke decor to world-class hospitality, we handle the intricacies so you can handle the celebration.
                      </p>
                      
                      <button onClick={() => setInquiryModalOpen(true)} className="inline-flex w-fit items-center gap-2 rounded-button bg-primary px-8 py-4 text-button font-medium text-white hover:bg-primary-hover transition-colors group mb-12">
                        Talk to a planner
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                      </button>

                      <div className="grid grid-cols-3 gap-6 pt-8 border-t border-primary/10">
                        <div>
                          <p className="text-caption text-muted-foreground uppercase tracking-wider mb-1">Weddings</p>
                          <p className="text-h5 font-serif text-foreground">150+</p>
                        </div>
                        <div>
                          <p className="text-caption text-muted-foreground uppercase tracking-wider mb-1">Destinations</p>
                          <p className="text-h5 font-serif text-foreground">12</p>
                        </div>
                        <div>
                          <p className="text-caption text-muted-foreground uppercase tracking-wider mb-1">Rating</p>
                          <p className="text-h5 font-serif text-foreground flex items-center gap-1">4.9 <Star size={16} className="text-secondary fill-secondary" /></p>
                        </div>
                      </div>
                    </div>

                    {/* Right Side: Featured Venue Card */}
                    <div className="w-full md:w-1/2 bg-secondary/10 p-8 md:p-12 flex items-center justify-center relative overflow-hidden">
                      {/* Decorative background blur */}
                      <div className="absolute inset-0 bg-[url('/placeholder-hero-2.jpg')] bg-cover bg-center opacity-30 blur-xl" />
                      
                      <div className="relative z-10 w-full max-w-sm bg-white rounded-card overflow-hidden shadow-2xl border border-white/40">
                        <div className="relative h-48 w-full">
                          <Image src="/placeholder-hero-3.jpg" alt="Featured Venue" fill className="object-cover" />
                          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                            <Star size={14} className="text-secondary fill-secondary" />
                            <span className="text-xs font-bold text-foreground">Featured</span>
                          </div>
                        </div>
                        <div className="p-6">
                          <h3 className="text-h5 font-serif text-foreground mb-1">The Royal Heritage Palace</h3>
                          <div className="flex items-center gap-1 text-muted-foreground text-small mb-6">
                            <MapPin size={16} />
                            <span>Udaipur, Rajasthan</span>
                          </div>
                          
                          <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                            <div>
                              <p className="text-xs text-muted-foreground uppercase tracking-wider">Capacity</p>
                              <p className="text-small font-medium text-foreground">Up to 800 pax</p>
                            </div>
                            <div className="text-right">
                              <p className="text-xs text-muted-foreground uppercase tracking-wider">Starting from</p>
                              <p className="text-small font-medium text-primary">₹35.5L</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "matchmaker" && (
                  <motion.div
                    key="matchmaker"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col md:flex-row w-full h-full"
                  >
                    {/* Left Side: Copy & Stats */}
                    <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                      <h2 className="text-h3 md:text-h2 font-serif text-foreground mb-4 leading-tight">
                        Plan Unforgettable <br/>
                        <span className="text-primary italic">Destination Weddings</span>
                      </h2>
                      <p className="text-body text-muted-foreground mb-10 max-w-md">
                        From luxury beachside resorts to heritage palaces, we curate flawless multi-day celebrations tailored entirely to your story.
                      </p>
                      
                      <div className="flex gap-4 mb-12">
                        <button onClick={() => setInquiryModalOpen(true)} className="inline-flex items-center gap-2 rounded-button bg-primary px-6 py-3 text-button font-medium text-white hover:bg-primary-hover transition-colors">
                          Talk to a planner
                        </button>
                        <button onClick={() => setIsOpen(false)} className="inline-flex items-center gap-2 rounded-button border border-primary px-6 py-3 text-button font-medium text-primary hover:bg-primary/5 transition-colors">
                          Explore styles
                        </button>
                      </div>

                      <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 pt-8 border-t border-primary/10">
                        <div>
                          <p className="text-caption text-muted-foreground uppercase tracking-wider mb-1">Avg. Planning</p>
                          <p className="text-h5 font-serif text-foreground flex items-center gap-2"><Clock size={20} className="text-secondary" /> 6-10 mo</p>
                        </div>
                        <div>
                          <p className="text-caption text-muted-foreground uppercase tracking-wider mb-1">Most Popular</p>
                          <p className="text-h5 font-serif text-foreground">Heritage</p>
                        </div>
                      </div>
                    </div>

                    {/* Right Side: Matchmaker Widget */}
                    <div className="w-full md:w-1/2 bg-secondary/10 p-8 md:p-12 flex items-center justify-center relative overflow-hidden">
                       {/* Decorative background blur */}
                       <div className="absolute inset-0 bg-[url('/placeholder-hero-4.jpg')] bg-cover bg-center opacity-30 blur-xl" />
                       
                       <div className="relative z-10 w-full max-w-md bg-white/95 backdrop-blur-xl rounded-card overflow-hidden shadow-2xl border border-white/40 p-8">
                          <div className="flex justify-between items-start mb-6">
                            <div>
                              <h3 className="text-h5 font-serif text-foreground mb-1">Quick Match</h3>
                              <p className="text-small text-muted-foreground">Find a style that fits your guest count & vibe.</p>
                            </div>
                            <span className="bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full">2 min</span>
                          </div>

                          <div className="grid grid-cols-2 gap-4 mb-6">
                            <div>
                              <label className="text-xs text-muted-foreground uppercase tracking-wider block mb-2">Wedding Style</label>
                              <select 
                                value={selectedStyle}
                                onChange={(e) => setSelectedStyle(e.target.value)}
                                className="w-full bg-white border border-gray-200 rounded-md py-3 px-4 text-small text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                              >
                                <option value="Beach">Beach</option>
                                <option value="Heritage">Heritage & Palace</option>
                                <option value="Resort">Resort</option>
                                <option value="Hill Station">Hill Station</option>
                                <option value="International">International</option>
                              </select>
                            </div>
                            <div>
                              <label className="text-xs text-muted-foreground uppercase tracking-wider block mb-2">Guest Count</label>
                              <select 
                                value={selectedGuests}
                                onChange={(e) => setSelectedGuests(e.target.value)}
                                className="w-full bg-white border border-gray-200 rounded-md py-3 px-4 text-small text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                              >
                                <option value="50-100">50 - 100</option>
                                <option value="100-250">100 - 250</option>
                                <option value="250-500">250 - 500</option>
                                <option value="500+">500+</option>
                              </select>
                            </div>
                          </div>

                          <div className="bg-background rounded-lg p-6 mb-6 border border-gray-100">
                            <div className="flex justify-between items-center mb-2">
                              <p className="text-small font-medium text-foreground">Typical Budget Range</p>
                              <span className="text-[10px] uppercase tracking-wider text-secondary border border-secondary px-2 py-1 rounded-full">Estimate</span>
                            </div>
                            <p className="text-h3 font-serif text-primary mb-2">
                              {getBudgetEstimate(selectedStyle, selectedGuests)}
                            </p>
                            <p className="text-xs text-muted-foreground">Depends on season, venue category, and number of functions.</p>
                          </div>

                          <button onClick={() => setInquiryModalOpen(true)} className="flex w-full items-center justify-center gap-2 rounded-button bg-primary px-6 py-4 text-button font-medium text-white hover:bg-primary-hover transition-colors mb-6 group">
                            Get a detailed plan
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                          </button>

                          <div className="flex justify-between text-center pt-6 border-t border-gray-100 px-4">
                            <div>
                              <p className="text-small font-serif text-foreground">Venue</p>
                              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Discover</p>
                            </div>
                            <div>
                              <p className="text-small font-serif text-foreground">Decor</p>
                              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Design</p>
                            </div>
                            <div>
                              <p className="text-small font-serif text-foreground">Execution</p>
                              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Deliver</p>
                            </div>
                          </div>
                       </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
    
    <InquiryModal 
      isOpen={inquiryModalOpen} 
      onClose={() => setInquiryModalOpen(false)} 
    />
    </>
  );
}
