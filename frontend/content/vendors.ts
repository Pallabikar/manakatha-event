export interface Vendor {
  name: string;
  slug: string;
  category: string;
  tagline: string;
  citiesServed: string[];
  images: string[];
  description: string;
}

export const vendors: Vendor[] = [
  {
    name: "Lumina Studio",
    slug: "lumina-studio",
    category: "Photography",
    tagline: "Cinematic storytelling through timeless imagery.",
    citiesServed: ["All Destinations", "International"],
    images: ["/placeholder-hero.jpg", "/placeholder-hero.jpg", "/placeholder-hero.jpg"],
    description: "Lumina Studio specializes in high-end editorial wedding photography and videography. They focus on candid moments, cinematic pre-wedding shoots at breathtaking locations, dramatic lighting, and aerial drone cinematography, delivering same-day edits ready to screen at your reception."
  },
  {
    name: "The Floral Atelier",
    slug: "floral-atelier",
    category: "Decor",
    tagline: "Bespoke floral architecture and event design.",
    citiesServed: ["Udaipur", "Jaipur", "Goa"],
    images: ["/placeholder-hero.jpg", "/placeholder-hero.jpg"],
    description: "Masters of immersive decor, The Floral Atelier transforms palaces and beaches alike with custom structures, mandap and entrance setups, photobooth zones, centerpieces, and sophisticated lighting installations."
  },
  {
    name: "Symphony Strings",
    slug: "symphony-strings",
    category: "Entertainment",
    tagline: "Live orchestral magic for your Sangeet and ceremonies.",
    citiesServed: ["All Destinations"],
    images: ["/placeholder-hero.jpg", "/placeholder-hero.jpg"],
    description: "A premier collective of classically trained musicians offering everything from a 12-piece string ensemble for your pheras to a high-energy fusion band and custom Sangeet choreography choreography assistance."
  },
  {
    name: "Gourmet Story",
    slug: "gourmet-story",
    category: "Catering",
    tagline: "Curated culinary experiences and molecular gastronomy.",
    citiesServed: ["Goa", "Kochi", "Hyderabad"],
    images: ["/placeholder-hero.jpg", "/placeholder-hero.jpg", "/placeholder-hero.jpg"],
    description: "Gourmet Story elevates wedding dining into a theatrical experience. Offering bespoke multi-cuisine menus curated by expert chefs, they showcase regional specialties, fusion creations, live cooking stations, interactive counters, and premium bar setups with custom cocktails."
  },
  {
    name: "Aura Glamour",
    slug: "aura-glamour",
    category: "Makeup & Hair",
    tagline: "Flawless, camera-ready bridal artistry.",
    citiesServed: ["Udaipur", "Jaipur", "Hyderabad"],
    images: ["/placeholder-hero.jpg", "/placeholder-hero.jpg"],
    description: "Aura Glamour’s elite team of beauty artists specializes in bridal makeup, family grooming, pre-wedding styling consultations, hair styling, accessory coordination, and trial sessions to ensure you look and feel your absolute best."
  },
  {
    name: "Motion Films",
    slug: "motion-films",
    category: "Videography",
    tagline: "Your wedding, shot like a blockbuster movie.",
    citiesServed: ["International", "Goa", "Bali"],
    images: ["/placeholder-hero.jpg", "/placeholder-hero.jpg"],
    description: "Using cinema-grade cameras and drone cinematography, Motion Films creates sweeping, emotional wedding films that perfectly encapsulate the scale of your destination and the intimacy of your vows."
  },
  {
    name: "Step & Sway",
    slug: "step-and-sway",
    category: "Choreography",
    tagline: "Unforgettable Sangeet performances made easy.",
    citiesServed: ["All Destinations"],
    images: ["/placeholder-hero.jpg", "/placeholder-hero.jpg"],
    description: "From romantic couple dances to massive family flash mobs, Step & Sway provides virtual and in-person choreography sessions ensuring everyone feels like a star on stage."
  },
  {
    name: "Seamless Transit",
    slug: "seamless-transit",
    category: "Logistics",
    tagline: "Luxury fleet and flawless guest management.",
    citiesServed: ["Udaipur", "Jaipur", "Goa"],
    images: ["/placeholder-hero.jpg", "/placeholder-hero.jpg"],
    description: "Ensuring your VIP guests never wait. From luxury vintage cars for the Baraat to a fleet of Mercedes for airport transfers, Seamless Transit handles ground logistics with military precision."
  }
];
