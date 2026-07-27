"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useSearchParams, useRouter } from "next/navigation";
import { ArrowRight, MapPin } from "lucide-react";
import { destinations, Destination } from "@/content/destinations";

const categories = ["All", "Heritage", "Beach", "Resort", "Hill", "International"];

export default function DestinationsGrid() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const initialCategory = searchParams.get("style") || "All";
  const [activeCategory, setActiveCategory] = useState(
    categories.includes(initialCategory) ? initialCategory : "All"
  );

  const budgetParam = searchParams.get("budget") || "All";
  const searchParam = searchParams.get("search") || "";

  // Update URL silently when category changes so links can be shared
  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    const params = new URLSearchParams(searchParams.toString());
    if (cat === "All") {
      params.delete("style");
    } else {
      params.set("style", cat);
    }
    router.replace(`/destinations?${params.toString()}`, { scroll: false });
  };

  const filteredDestinations = destinations.filter(dest => {
    const matchesCategory = activeCategory === "All" || dest.bestFor.includes(activeCategory);
    
    let matchesBudget = true;
    if (budgetParam !== "All") {
      const range = dest.avgBudgetRange;
      if (budgetParam === "15L-30L") {
        matchesBudget = range.includes("20L") || range.includes("25L") || range.includes("30L") || range.includes("15L");
      } else if (budgetParam === "30L-50L") {
        matchesBudget = range.includes("30L") || range.includes("40L") || range.includes("50L") || range.includes("25L");
      } else if (budgetParam === "50L-1Cr") {
        matchesBudget = range.includes("50L") || range.includes("60L") || range.includes("70L") || range.includes("80L") || range.includes("1Cr");
      } else if (budgetParam === "1Cr+") {
        matchesBudget = range.includes("1Cr") || range.includes("1.2Cr") || range.includes("1.5Cr") || range.includes("2.5Cr");
      }
    }

    const matchesSearch = !searchParam || dest.name.toLowerCase().includes(searchParam.toLowerCase());

    return matchesCategory && matchesBudget && matchesSearch;
  });

  return (
    <div className="w-full">
      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoryChange(cat)}
            className={`px-6 py-2 rounded-full border transition-all ${
              activeCategory === cat 
                ? "bg-primary border-primary text-white" 
                : "bg-transparent border-secondary/40 text-foreground hover:border-primary/50"
            }`}
          >
            <span className="text-small font-medium uppercase tracking-wider">{cat}</span>
          </button>
        ))}
      </div>

      {/* Animated Grid */}
      {filteredDestinations.length > 0 ? (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredDestinations.map((dest, i) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={dest.slug}
              >
                <Link 
                  href={`/destinations/${dest.slug}`}
                  className="group relative flex flex-col h-[450px] md:h-[500px] rounded-card overflow-hidden shadow-sm hover:shadow-xl transition-shadow"
                >
                  <div className="absolute inset-0 z-0">
                    <Image
                      src={dest.image}
                      alt={dest.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  </div>
                  
                  <div className="absolute top-6 left-6 z-10 flex gap-2">
                    {dest.bestFor.map(tag => (
                      <span key={tag} className="bg-black/40 backdrop-blur-md text-white text-caption uppercase tracking-wider px-3 py-1 rounded-full border border-white/20">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="absolute inset-0 z-10 flex flex-col justify-end p-8 text-white">
                    <div className="flex items-center gap-2 mb-2 text-white/80">
                      <MapPin size={16} className="text-secondary" />
                      <span className="text-small font-medium tracking-wide uppercase">{dest.region}</span>
                    </div>
                    <h3 className="font-serif text-h3 mb-2">{dest.name}</h3>
                    <p className="text-small text-white/90 line-clamp-2 mb-6">{dest.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-small font-medium text-secondary">{dest.avgBudgetRange}</span>
                      <span className="inline-flex items-center gap-2 text-button font-medium text-white group-hover:text-secondary transition-colors">
                        Explore
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="text-center py-16 bg-card border border-secondary/15 rounded-card max-w-md mx-auto shadow-sm">
          <p className="text-body text-muted mb-4 font-serif">No destinations match your search filters.</p>
          <button 
            onClick={() => {
              setActiveCategory("All");
              router.replace("/destinations");
            }}
            className="text-small font-bold uppercase tracking-widest text-primary border-b-2 border-primary hover:text-secondary hover:border-secondary transition-colors pb-1"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
