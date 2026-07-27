export interface WeddingCaseStudy {
  coupleNames: string;
  destination: string;
  guestCount: number;
  budgetBracket: string;
  image: string;
  video?: string;
  slug: string;
}

export const realWeddings: WeddingCaseStudy[] = [
  {
    coupleNames: "Aisha & Rohan",
    destination: "The Leela Palace, Udaipur",
    guestCount: 250,
    budgetBracket: "Premium",
    image: "/placeholder-hero.jpg",
    slug: "aisha-rohan"
  },
  {
    coupleNames: "Priya & Vikram",
    destination: "Taj Exotica, Goa",
    guestCount: 150,
    budgetBracket: "Luxury",
    image: "/placeholder-hero.jpg",
    slug: "priya-vikram"
  },
  {
    coupleNames: "Sarah & Arjun",
    destination: "Lake Como, Italy",
    guestCount: 80,
    budgetBracket: "Ultra-Luxury",
    image: "/placeholder-hero.jpg",
    slug: "sarah-arjun"
  },
  {
    coupleNames: "Neha & Kabir",
    destination: "Rambagh Palace, Jaipur",
    guestCount: 400,
    budgetBracket: "Premium",
    image: "/placeholder-hero.jpg",
    slug: "neha-kabir"
  }
];
