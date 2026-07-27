export interface Destination {
  name: string;
  slug: string;
  hook: string;
  image: string;
  region: string;
  bestFor: string[];
  avgBudgetRange: string;
  description: string;
}

export const destinations: Destination[] = [
  {
    name: "Udaipur",
    slug: "udaipur",
    hook: "Where royal heritage meets romantic lakeside sunsets.",
    image: "/placeholder-hero.jpg",
    region: "Rajasthan, India",
    bestFor: ["Heritage", "Resort"],
    avgBudgetRange: "₹50L - ₹1.5Cr",
    description: "The City of Lakes provides a majestic backdrop for your royal wedding. From historic palaces to luxury lakefront resorts, Udaipur offers unmatched regal elegance."
  },
  {
    name: "Goa",
    slug: "goa",
    hook: "Where the Arabian Sea witnesses your vows.",
    image: "/placeholder-hero-2.jpg",
    region: "West Coast, India",
    bestFor: ["Beach", "Resort"],
    avgBudgetRange: "₹30L - ₹80L",
    description: "Exchange vows with the sound of the waves. Goa blends laid-back beach vibes with high-end luxury resorts for an unforgettable tropical celebration."
  },
  {
    name: "Jaipur",
    slug: "jaipur",
    hook: "Where majestic palaces paint your perfect beginning.",
    image: "/placeholder-hero-3.jpg",
    region: "Rajasthan, India",
    bestFor: ["Heritage", "Resort"],
    avgBudgetRange: "₹40L - ₹1.2Cr",
    description: "The Pink City is synonymous with grandeur. Experience a wedding fit for royalty amidst centuries-old forts and breathtaking palatial architecture."
  },
  {
    name: "Hyderabad",
    slug: "hyderabad",
    hook: "Where royal heritage meets modern luxury.",
    image: "/placeholder-hero-4.jpg",
    region: "Telangana, India",
    bestFor: ["Heritage", "Luxury"],
    avgBudgetRange: "₹40L - ₹1.5Cr",
    description: "From Nizami grandeur at the Taj Falaknuma Palace to sprawling cinematic settings at Ramoji Film City, Hyderabad is the perfect destination for high-end celebrations."
  },
  {
    name: "Mahabalipuram",
    slug: "mahabalipuram",
    hook: "Timeless stone carvings and crashing ocean waves.",
    image: "/placeholder-hero-5.jpg",
    region: "Tamil Nadu, India",
    bestFor: ["Beach", "Heritage"],
    avgBudgetRange: "₹30L - ₹70L",
    description: "A UNESCO World Heritage site featuring dramatic rock-cut temples and modern luxury beach resorts for a deeply cultural and scenic coastal celebration."
  },
  {
    name: "Kochi",
    slug: "kochi",
    hook: "Serene backwaters and historic colonial charm.",
    image: "/placeholder-hero-6.jpg",
    region: "Kerala, India",
    bestFor: ["Beach", "Resort"],
    avgBudgetRange: "₹25L - ₹60L",
    description: "Nestled in God's Own Country, Kochi combines tranquil backwaters, coconut groves, and heritage boutique resorts for an intimate, scenic celebration."
  },
  {
    name: "Bali",
    slug: "bali",
    hook: "Where tropical magic and spiritual romance intertwine.",
    image: "/placeholder-hero-7.jpg",
    region: "Indonesia",
    bestFor: ["International", "Beach", "Resort"],
    avgBudgetRange: "₹40L - ₹1.2Cr",
    description: "Bali is the ultimate international destination for luxury beach clubs, cliffside chapels, and lush jungle villas steeped in tropical romance."
  },
  {
    name: "Dubai",
    slug: "dubai",
    hook: "The global symbol of ultra-modern luxury and desert romance.",
    image: "/placeholder-hero.jpg",
    region: "United Arab Emirates",
    bestFor: ["International", "Luxury", "Desert"],
    avgBudgetRange: "₹60L - ₹2.5Cr",
    description: "From soaring skyscrapers and private beach clubs to golden desert dunes, Dubai offers spectacular, grand backdrops for a cosmopolitan, luxury wedding."
  }
];
