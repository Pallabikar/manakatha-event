import React from "react";

export function Container({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`max-w-7xl mx-auto px-6 md:px-12 ${className}`}>
      {children}
    </div>
  );
}
