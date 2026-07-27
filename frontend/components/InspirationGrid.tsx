"use client";

import React from "react";
import { Container } from "@/components/ui/Container";
import BounceCards from "./BounceCards";

const inspirationImages = [
  "/inspiration-1.png",
  "/inspiration-2.png",
  "/inspiration-3.png",
  "/inspiration-4.png",
  "/inspiration-5.jpeg",
  "/inspiration-6.png",
  "/inspiration-7.png",
  "/inspiration-8.jpeg",
  "/inspiration-9.jpeg",
  "/inspiration-10.png",
];

const transformStyles = [
  "rotate(-18deg) translate(-495px, -15px)",
  "rotate(-14deg) translate(-385px, -8px)",
  "rotate(-10deg) translate(-275px, -3px)",
  "rotate(-6deg) translate(-165px, 0px)",
  "rotate(-2deg) translate(-55px, 2px)",
  "rotate(2deg) translate(55px, 2px)",
  "rotate(6deg) translate(165px, 0px)",
  "rotate(10deg) translate(275px, -3px)",
  "rotate(14deg) translate(385px, -8px)",
  "rotate(18deg) translate(495px, -15px)"
];

export default function InspirationGrid() {
  return (
    <section className="py-section-lg bg-background overflow-hidden">
      <Container>
        <div className="mb-16 text-center md:text-left">
          <span className="text-small uppercase tracking-widest text-primary font-medium block mb-3">
            Real Weddings
          </span>
          <h2 className="text-h2 md:text-h1 font-serif text-foreground tracking-tight">
            Inspired by your dreams
          </h2>
        </div>

        {/* Responsive scaling container to keep BounceCards centered and prevent page overflow on mobile */}
        <div className="w-full overflow-x-auto hide-scrollbar py-8 flex justify-center items-center">
          <div className="scale-[0.4] xs:scale-[0.5] sm:scale-75 md:scale-90 lg:scale-100 origin-center transition-transform duration-300">
            <BounceCards
              className="custom-bounceCards"
              images={inspirationImages}
              containerWidth={1200}
              containerHeight={450}
              animationDelay={0.4}
              animationStagger={0.05}
              easeType="elastic.out(1, 0.6)"
              transformStyles={transformStyles}
              enableHover={true}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

