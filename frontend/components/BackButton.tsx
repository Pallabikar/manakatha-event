"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function BackButton({ href = "/", label = "Back to Home" }: { href?: string, label?: string }) {
  return (
    <div className="py-6 bg-background">
      <Link 
        href={href}
        className="group inline-flex items-center gap-3 text-button font-medium text-muted hover:text-primary transition-colors"
      >
        <span className="relative flex items-center justify-center w-8 h-8 rounded-full border border-secondary group-hover:border-primary transition-colors overflow-hidden">
          <ArrowLeft size={16} className="absolute group-hover:-translate-x-[150%] transition-transform duration-300" />
          <ArrowLeft size={16} className="absolute translate-x-[150%] group-hover:translate-x-0 transition-transform duration-300 delay-75" />
        </span>
        {label}
      </Link>
    </div>
  );
}
