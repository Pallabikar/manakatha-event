export interface Testimonial {
  coupleNames: string;
  weddingLocation: string;
  quote: string;
  rating: number; // usually 5
  date: string; // ISO or human readable
}

export const testimonials: Testimonial[] = [
  {
    coupleNames: "Priya & Rahul",
    weddingLocation: "Goa, India",
    quote: "Flawless execution, every detail was magical. The team transformed our vision into reality with such grace and professionalism. They handled our three-day celebration with multiple events seamlessly, and we could actually enjoy our own wedding without stress. Truly grateful for their expertise!",
    rating: 5,
    date: "2026-02-14"
  },
  {
    coupleNames: "Anjali & Vikram",
    weddingLocation: "Udaipur, Rajasthan",
    quote: "We had a dream wedding and Manakatha made it possible! From our first meeting to the last dance, every moment exceeded our expectations. The attention to detail, creative vision, and flawless coordination made our destination wedding in Udaipur absolutely magical. We're still receiving compliments months later!",
    rating: 5,
    date: "2025-12-28"
  },
  {
    coupleNames: "Meera & Aditya",
    weddingLocation: "Jaipur, Rajasthan",
    quote: "Working with Manakatha was the best decision we made. They took our scattered ideas and created a cohesive, stunning celebration that felt uniquely ours. The decor was breathtaking, the coordination was perfect, and their creative team brought elements we never would have imagined. Absolutely worth every penny!",
    rating: 5,
    date: "2026-01-10"
  }
];
