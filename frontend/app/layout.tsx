import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import BackToTop from "@/components/BackToTop";

import Providers from "@/components/Providers";

import PageTransition from "@/components/PageTransition";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://manakathaevents.com"),
  title: {
    default: "Manakatha Events | Luxury Destination Weddings",
    template: "%s | Manakatha Events"
  },
  description: "Curating unforgettable luxury destination weddings across the globe. We translate your story into breathtaking experiences.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    title: "Manakatha Events | Luxury Destination Weddings",
    description: "Curating unforgettable luxury destination weddings across the globe.",
    siteName: "Manakatha Events",
    images: [
      {
        url: "/placeholder-hero.jpg",
        width: 1200,
        height: 630,
        alt: "Manakatha Events Luxury Wedding"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Manakatha Events | Luxury Destination Weddings",
    description: "Curating unforgettable luxury destination weddings across the globe.",
    images: ["/placeholder-hero.jpg"]
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${fraunces.variable} font-sans bg-background text-foreground antialiased font-medium`}>
        <Providers>
          <SmoothScroll>
            <Nav />
            <PageTransition>
              <main className="min-h-screen">{children}</main>
            </PageTransition>
            <Footer />
            <FloatingWhatsApp />
            <BackToTop />
          </SmoothScroll>
        </Providers>
      </body>
    </html>
  );
}
