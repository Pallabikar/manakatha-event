"use client";

import React from "react";
import { Container } from "@/components/ui/Container";
import DomeGallery from "./DomeGallery";

const domeImages = [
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
  "/decor-service-1.png",
  "/decor-service-2.png",
  "/decor-service-3.png",
  "/decor-service-4.png",
];

export default function InfiniteMarquee() {
  return (
    <section className="py-section-sm bg-background overflow-hidden relative">
      <Container>
        <div className="text-center mb-10">
          <h2 className="text-h2 md:text-h1 font-serif text-foreground tracking-tight mb-2">
            150+ Celebrations Curated
          </h2>
          <span className="text-small uppercase tracking-widest text-primary font-medium block">
            Across luxury destinations, exquisite themes, & prestigious venues
          </span>
        </div>
      </Container>

      {/* Dome Gallery Area */}
      <div className="relative w-full h-[550px] overflow-hidden my-4">
        <DomeGallery
          images={domeImages}
          fit={0.8}
          minRadius={550}
          maxVerticalRotationDeg={0}
          segments={34}
          dragDampening={2}
          grayscale={false}
          overlayBlurColor="#FFFFFF" // Matches light background theme
          imageBorderRadius="16px"
          openedImageBorderRadius="24px"
          openedImageWidth="280px"
          openedImageHeight="380px"
        />
      </div>
    </section>
  );
}

