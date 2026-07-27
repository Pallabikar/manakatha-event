"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface PageHeroProps {
  headline: string;
  imageSrc: string;
  altText: string;
}

export default function PageHero({ headline, imageSrc, altText }: PageHeroProps) {
  const words = headline.split(" ");

  return (
    <section className="relative h-[80svh] md:h-[90svh] w-full overflow-hidden bg-background">
      {/* Curtain Reveal Overlay */}
      <motion.div
        className="absolute inset-0 z-30 bg-primary origin-top"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1], delay: 0.1 }}
      />

      {/* Background Image */}
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut", delay: 0.4 }}
      >
        <Image
          src={imageSrc}
          alt={altText}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        {/* Dark overlay to make text readable */}
        <div className="absolute inset-0 bg-black/50" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">
        <h1 className="flex flex-wrap justify-center gap-x-3 gap-y-1 md:gap-x-5 text-h2 md:text-h1 font-serif tracking-tight max-w-5xl">
          {words.map((word, index) => (
            <div key={index} className="overflow-hidden">
              <motion.span
                className="inline-block pb-2"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.8,
                  ease: [0.33, 1, 0.68, 1],
                  delay: 0.8 + index * 0.1,
                }}
              >
                {word}
              </motion.span>
            </div>
          ))}
        </h1>
      </div>
    </section>
  );
}
