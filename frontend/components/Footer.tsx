"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/config";

const InstagramIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const FacebookIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-16 px-6 md:px-12 mt-section-sm border-t-4 border-secondary">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand Column */}
        <div className="lg:col-span-1 flex flex-col gap-6">
          <Link href="/" className="flex items-center gap-3 font-serif text-h4 font-medium tracking-tight text-background hover:opacity-80 transition-opacity">
             <Image src="/logo.png" alt="Manakatha Events Logo" width={48} height={48} className="rounded-full object-cover border-2 border-secondary" />
             Manakatha
          </Link>
          <p className="text-muted/70 text-small max-w-xs">
            {siteConfig.description}
          </p>
          <div className="flex items-center gap-4 mt-2">
            <a href={siteConfig.socials.instagram} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-background/10 hover:bg-secondary hover:text-foreground transition-colors" aria-label="Instagram">
              <InstagramIcon size={20} />
            </a>
            <a href={siteConfig.socials.facebook} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-background/10 hover:bg-secondary hover:text-foreground transition-colors" aria-label="Facebook">
              <FacebookIcon size={20} />
            </a>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex flex-col gap-4">
          <h4 className="font-serif text-h6 text-secondary mb-2">Explore</h4>
          <ul className="flex flex-col gap-3">
            {siteConfig.navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-muted/70 hover:text-secondary text-small transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-4">
          <h4 className="font-serif text-h6 text-secondary mb-2">Contact</h4>
          <div className="flex flex-col gap-3">
            <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-3 text-muted/70 hover:text-secondary text-small transition-colors group">
              <Mail size={16} className="text-secondary group-hover:scale-110 transition-transform" />
              {siteConfig.contact.email}
            </a>
            <a 
              href={`https://wa.me/${siteConfig.contact.whatsapp.number}?text=${encodeURIComponent(siteConfig.contact.whatsapp.messageTemplate)}`}
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-muted/70 hover:text-secondary text-small transition-colors group"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="text-secondary group-hover:scale-110 transition-transform">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* Locations */}
        <div className="flex flex-col gap-4">
          <h4 className="font-serif text-h6 text-secondary mb-2">Locations</h4>
          <div className="flex flex-col gap-5">
            {siteConfig.contact.locations.map((loc, i) => (
              <div key={i} className="flex gap-3">
                <MapPin size={16} className="text-secondary shrink-0 mt-1" />
                <div>
                  <p className="text-small text-background font-medium mb-1">{loc.city}</p>
                  <p className="text-small text-muted/50 leading-relaxed">{loc.address}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-muted/20 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-caption text-muted/50 text-center md:text-left">
          &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          {siteConfig.legalLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-caption text-muted/50 hover:text-secondary transition-colors">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
