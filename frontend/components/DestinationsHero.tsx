"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, IndianRupee, Users, Search } from "lucide-react";

const heroImages = [
  "/placeholder-hero-2.jpg",
  "/placeholder-hero-3.jpg",
  "/placeholder-hero-4.jpg",
  "/placeholder-hero-6.jpg",
];

const budgetQuickTags = [
  { label: "₹15L - ₹30L", value: "15L-30L" },
  { label: "₹30L - ₹50L", value: "30L-50L" },
  { label: "₹50L - ₹1Cr", value: "50L-1Cr" },
  { label: "₹1Cr+", value: "1Cr+" },
];

export default function DestinationsHero() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  // Form states
  const [destination, setDestination] = useState(searchParams.get("search") || "All");
  const [budget, setBudget] = useState(searchParams.get("budget") || "All");
  const [guests, setGuests] = useState(searchParams.get("guests") || "All");

  // Rotating background images every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImgIndex((prev) => (prev + 1) % heroImages.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Synchronize component states when query parameters change (e.g. from clear/reset)
  useEffect(() => {
    setDestination(searchParams.get("search") || "All");
    setBudget(searchParams.get("budget") || "All");
    setGuests(searchParams.get("guests") || "All");
  }, [searchParams]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    
    if (destination && destination !== "All") {
      params.set("search", destination);
    } else {
      params.delete("search");
    }

    if (budget && budget !== "All") {
      params.set("budget", budget);
    } else {
      params.delete("budget");
    }

    if (guests && guests !== "All") {
      params.set("guests", guests);
    } else {
      params.delete("guests");
    }

    router.replace(`/destinations?${params.toString()}`, { scroll: false });
  };

  const handleQuickTagClick = (tagValue: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("budget", tagValue);
    router.replace(`/destinations?${params.toString()}`, { scroll: false });
  };

  return (
    <section className="relative min-h-[90svh] w-full overflow-hidden bg-primary py-20 flex items-center">
      {/* Background Slideshow */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentImgIndex}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 w-full h-full"
          >
            <Image
              src={heroImages[currentImgIndex]}
              alt={`Wedding destination background slide ${currentImgIndex + 1}`}
              fill
              priority
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
        {/* Deep Green gradient overlay matching brand color combination */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/60 to-black/45" />
      </div>

      {/* Grid Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Headline and Quick Tags */}
        <div className="lg:col-span-7 text-white flex flex-col gap-6">
          <span className="text-small uppercase tracking-widest text-secondary font-semibold block">
            Luxury Destination Weddings
          </span>
          <h1 className="text-h2 md:text-h1 font-serif text-white tracking-tight leading-tight max-w-2xl">
            Plan Unforgettable Destination Weddings
          </h1>
          <p className="text-body text-white/90 leading-relaxed max-w-xl">
            From the grand heritage palaces of Rajasthan to serene beachfront backwaters and scenic international shores, we orchestrate seamless luxury weddings tailored to your vision.
          </p>

          {/* Quick Filters */}
          <div className="mt-4">
            <span className="text-caption uppercase tracking-wider text-secondary font-bold block mb-3">
              Filter by budget
            </span>
            <div className="flex flex-wrap gap-2">
              {budgetQuickTags.map((tag) => (
                <button
                  key={tag.value}
                  onClick={() => handleQuickTagClick(tag.value)}
                  className={`text-caption uppercase tracking-wider font-semibold px-4 py-2 rounded-full border transition-all ${
                    budget === tag.value
                      ? "bg-secondary border-secondary text-primary"
                      : "bg-white/10 hover:bg-white/20 border-white/20 text-white"
                  }`}
                >
                  {tag.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Booking Search Form Card */}
        <div className="lg:col-span-5 w-full max-w-md mx-auto">
          <div className="bg-card/95 backdrop-blur-md border border-secondary/20 p-8 rounded-card shadow-2xl">
            <h2 className="font-serif text-h4 text-primary mb-2">Find Your Perfect Venue</h2>
            <p className="text-small text-muted mb-6">Select your preferences below to discover matching luxury backdrops.</p>

            <form onSubmit={handleSearchSubmit} className="flex flex-col gap-5">
              {/* Destination Selection */}
              <div className="flex flex-col gap-1.5">
                <label className="text-caption font-bold text-primary uppercase tracking-wider flex items-center gap-1.5">
                  <MapPin size={14} className="text-secondary" />
                  Select Destination
                </label>
                <div className="relative">
                  <select
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full bg-background border border-secondary/30 rounded-button px-4 py-2.5 text-small text-foreground focus:outline-none focus:border-primary transition-all appearance-none"
                  >
                    <option value="All">All Locations</option>
                    <option value="Jaipur">Jaipur, Rajasthan</option>
                    <option value="Udaipur">Udaipur, Rajasthan</option>
                    <option value="Goa">Goa (Beaches & Resorts)</option>
                    <option value="Hyderabad">Hyderabad, Telangana</option>
                    <option value="Mahabalipuram">Mahabalipuram, Tamil Nadu</option>
                    <option value="Kochi">Kochi, Kerala</option>
                    <option value="Bali">Bali, Indonesia</option>
                    <option value="Dubai">Dubai, UAE</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted">
                    ▼
                  </div>
                </div>
              </div>

              {/* Budget Selection */}
              <div className="flex flex-col gap-1.5">
                <label className="text-caption font-bold text-primary uppercase tracking-wider flex items-center gap-1.5">
                  <IndianRupee size={14} className="text-secondary" />
                  Estimated Budget
                </label>
                <div className="relative">
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full bg-background border border-secondary/30 rounded-button px-4 py-2.5 text-small text-foreground focus:outline-none focus:border-primary transition-all appearance-none"
                  >
                    <option value="All">Any Budget Range</option>
                    <option value="15L-30L">₹15 Lakhs - ₹30 Lakhs</option>
                    <option value="30L-50L">₹30 Lakhs - ₹50 Lakhs</option>
                    <option value="50L-1Cr">₹50 Lakhs - ₹1 Crore</option>
                    <option value="1Cr+">₹1 Crore +</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted">
                    ▼
                  </div>
                </div>
              </div>

              {/* Guest Count Selection */}
              <div className="flex flex-col gap-1.5">
                <label className="text-caption font-bold text-primary uppercase tracking-wider flex items-center gap-1.5">
                  <Users size={14} className="text-secondary" />
                  Guest Capacity
                </label>
                <div className="relative">
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full bg-background border border-secondary/30 rounded-button px-4 py-2.5 text-small text-foreground focus:outline-none focus:border-primary transition-all appearance-none"
                  >
                    <option value="All">Any Capacity</option>
                    <option value="Intimate">Under 150 guests</option>
                    <option value="Grand">150 - 350 guests</option>
                    <option value="Royal">350+ guests</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted">
                    ▼
                  </div>
                </div>
              </div>

              {/* Search Button */}
              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-white font-serif tracking-wide py-3 px-6 rounded-button border border-secondary hover:border-white transition-all flex items-center justify-center gap-2 shadow-lg mt-2"
              >
                <Search size={18} className="text-secondary" />
                Plan My Wedding
              </button>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
}
