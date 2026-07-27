import React from "react";

export function SectionHeading({
  title,
  subtitle,
  className = "",
  as = "h2",
}: {
  title: string;
  subtitle?: string;
  className?: string;
  as?: "h1" | "h2";
}) {
  const HeadingTag = as;
  const headingClasses = as === "h1" 
    ? "text-h2 md:text-h1 font-serif text-foreground" 
    : "text-h2 font-serif text-foreground";

  return (
    <div className={`mb-12 ${className}`}>
      {subtitle && (
        <span className="text-small uppercase tracking-widest text-primary font-medium block mb-3">
          {subtitle}
        </span>
      )}
      <HeadingTag className={headingClasses}>{title}</HeadingTag>
    </div>
  );
}
