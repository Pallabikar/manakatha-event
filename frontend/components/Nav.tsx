"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/config";

export default function Nav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [mobileMenuOpen]);

  return (
    <>
      <motion.nav
        initial={{ backgroundColor: "rgba(253, 251, 247, 0)", borderBottomColor: "rgba(227, 224, 216, 0)", boxShadow: "none" }}
        animate={{
          backgroundColor: isScrolled ? "rgba(253, 251, 247, 0.95)" : "rgba(253, 251, 247, 0)",
          borderBottomColor: isScrolled ? "rgba(227, 224, 216, 1)" : "rgba(227, 224, 216, 0)",
          boxShadow: isScrolled ? "0 4px 6px -1px rgba(0, 0, 0, 0.05)" : "none",
        }}
        transition={{ duration: 0.3 }}
        className="fixed top-0 left-0 right-0 z-50 py-4 px-6 md:px-12 backdrop-blur-md border-b"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 font-serif text-h5 font-medium tracking-tight z-50 text-foreground">
            <Image src="/logo.png" alt="Manakatha Events Logo" width={40} height={40} className="rounded-full object-cover" />
            Manakatha Events
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            <div className="flex items-center gap-6 lg:gap-8 text-small font-medium uppercase tracking-wider text-foreground">
              {siteConfig.navLinks.map((link) => {
                const isActive = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                return (
                  <Link 
                    key={link.href} 
                    href={link.href} 
                    className={`transition-colors relative py-1 ${isActive ? "text-primary" : "hover:text-primary"}`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.div 
                        layoutId="nav-indicator"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary"
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>
            <Link 
              href="/#inquiry"
              className="inline-flex items-center justify-center rounded-button font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 bg-primary text-white hover:bg-primary-hover px-4 py-2 text-small"
            >
              Start Your Story
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 z-50 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ type: "tween", duration: 0.4, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-background flex flex-col items-center justify-center p-6 md:hidden"
          >
            <div className="flex flex-col items-center gap-8 w-full max-w-sm">
              {siteConfig.navLinks.map((link, i) => {
                const isActive = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.1, duration: 0.4 }}
                  >
                    <Link
                      href={link.href}
                      className={`text-h3 font-serif transition-colors relative ${isActive ? "text-primary" : "text-foreground hover:text-primary"}`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {link.label}
                      {isActive && (
                        <motion.div 
                          className="absolute -bottom-2 left-1/4 right-1/4 h-[2px] bg-primary"
                        />
                      )}
                    </Link>
                  </motion.div>
                );
              })}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + siteConfig.navLinks.length * 0.1, duration: 0.4 }}
                className="mt-4 w-full"
              >
                <Link
                  href="/#inquiry"
                  className="w-full inline-flex items-center justify-center rounded-button font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 bg-primary text-white hover:bg-primary-hover px-8 py-4 text-h6 text-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Start Your Story
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
