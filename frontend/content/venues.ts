export interface Venue {
  name: string;
  slug: string;
  destinationSlug: string;
  images: string[];
  maxGuests: number;
  type: string;
  startingPrice: string;
  description: string;
}

export const venues: Venue[] = [
  {
    name: "The Leela Palace",
    slug: "the-leela-palace-udaipur",
    destinationSlug: "udaipur",
    images: ["/placeholder-hero.jpg", "/placeholder-hero.jpg", "/placeholder-hero.jpg"],
    maxGuests: 400,
    type: "Heritage",
    startingPrice: "₹80L",
    description: "Timeless elegance combined with impeccable service and stunning aesthetics on the serene banks of Lake Pichola."
  },
  {
    name: "Taj Falaknuma Palace",
    slug: "taj-falaknuma-palace-hyderabad",
    destinationSlug: "hyderabad",
    images: ["/placeholder-hero.jpg", "/placeholder-hero.jpg"],
    maxGuests: 300,
    type: "Heritage",
    startingPrice: "₹1.2Cr",
    description: "Hyderabad's crown jewel, offering royal grandeur, breathtaking architecture, and heritage-steeped Nizam hospitality."
  },
  {
    name: "Ramoji Film City",
    slug: "ramoji-film-city-hyderabad",
    destinationSlug: "hyderabad",
    images: ["/placeholder-hero.jpg", "/placeholder-hero.jpg"],
    maxGuests: 2000,
    type: "Resort",
    startingPrice: "₹40L",
    description: "Versatile settings with cinematic backdrops, massive spaces, and endless creative possibilities for grand celebrations."
  },
  {
    name: "Park Hyatt",
    slug: "park-hyatt-hyderabad",
    destinationSlug: "hyderabad",
    images: ["/placeholder-hero.jpg", "/placeholder-hero.jpg"],
    maxGuests: 500,
    type: "Resort",
    startingPrice: "₹65L",
    description: "Contemporary luxury with refined interiors, stunning courtyards, and exceptional culinary hospitality."
  },
  {
    name: "Novotel",
    slug: "novotel-hyderabad",
    destinationSlug: "hyderabad",
    images: ["/placeholder-hero.jpg", "/placeholder-hero.jpg"],
    maxGuests: 1000,
    type: "Resort",
    startingPrice: "₹50L",
    description: "Modern sophistication with world-class amenities, massive convention spaces, and convenient location."
  },
  {
    name: "ITC Kakatiya",
    slug: "itc-kakatiya-hyderabad",
    destinationSlug: "hyderabad",
    images: ["/placeholder-hero.jpg", "/placeholder-hero.jpg"],
    maxGuests: 400,
    type: "Resort",
    startingPrice: "₹45L",
    description: "Grand ballrooms and extensive facilities perfect for large-scale celebrations and impeccable traditional service."
  },
  {
    name: "Taj Exotica Resort & Spa",
    slug: "taj-exotica-goa",
    destinationSlug: "goa",
    images: ["/placeholder-hero.jpg", "/placeholder-hero.jpg"],
    maxGuests: 600,
    type: "Beach",
    startingPrice: "₹60L",
    description: "Set across 56 acres of lush gardens along the Arabian Sea, offering private beach access and massive banqueting lawns."
  },
  {
    name: "W Goa",
    slug: "w-goa",
    destinationSlug: "goa",
    images: ["/placeholder-hero.jpg", "/placeholder-hero.jpg"],
    maxGuests: 300,
    type: "Resort",
    startingPrice: "₹70L",
    description: "For the modern couple looking for a vibrant beach celebration beneath the historic Chapora Fort."
  },
  {
    name: "Rambagh Palace",
    slug: "rambagh-palace-jaipur",
    destinationSlug: "jaipur",
    images: ["/placeholder-hero.jpg", "/placeholder-hero.jpg", "/placeholder-hero.jpg"],
    maxGuests: 800,
    type: "Heritage",
    startingPrice: "₹1.5Cr",
    description: "Once the residence of the Maharaja of Jaipur, offering Mughal gardens and centuries-old regal grandeur."
  },
  {
    name: "Taj Kumarakom Resort",
    slug: "taj-kumarakom-kochi",
    destinationSlug: "kochi",
    images: ["/placeholder-hero.jpg", "/placeholder-hero.jpg"],
    maxGuests: 200,
    type: "Resort",
    startingPrice: "₹40L",
    description: "A colonial estate on the backwaters offering a deeply romantic, nature-immersed wedding setting."
  },
  {
    name: "Radisson Blu Temple Bay",
    slug: "radisson-blu-mahabalipuram",
    destinationSlug: "mahabalipuram",
    images: ["/placeholder-hero.jpg", "/placeholder-hero.jpg"],
    maxGuests: 800,
    type: "Beach",
    startingPrice: "₹45L",
    description: "A seaside luxury resort overlooking the Bay of Bengal, offering massive lawns and a majestic coastal vibe."
  },
  {
    name: "Armani Hotel",
    slug: "armani-hotel-dubai",
    destinationSlug: "dubai",
    images: ["/placeholder-hero.jpg", "/placeholder-hero.jpg"],
    maxGuests: 400,
    type: "International",
    startingPrice: "₹1.8Cr",
    description: "Ultra-luxury international destination wedding located inside the Burj Khalifa with sophisticated modern styling."
  },
  {
    name: "AYANA Resort",
    slug: "ayana-resort-bali",
    destinationSlug: "bali",
    images: ["/placeholder-hero.jpg", "/placeholder-hero.jpg", "/placeholder-hero.jpg"],
    maxGuests: 500,
    type: "International",
    startingPrice: "₹80L",
    description: "Perched on towering limestone cliffs overlooking the Indian Ocean, boasting spectacular glass chapels and private beaches."
  }
];
