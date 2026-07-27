import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#FFFFFF",
        foreground: "#000000",
        primary: {
          DEFAULT: "#0E352C",
          hover: "#154D40",
        },
        secondary: {
          DEFAULT: "#C7A254",
          foreground: "#000000",
        },
        muted: {
          DEFAULT: "#333333", // Changed from light beige to dark gray for clear text visibility
          foreground: "#111111",
        },
        card: {
          DEFAULT: "#FFFFFF",
          foreground: "#000000",
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        serif: ["var(--font-fraunces)", "serif"],
      },
      fontSize: {
        h1: ["3.5rem", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        h2: ["2.5rem", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        h3: ["2rem", { lineHeight: "1.2", letterSpacing: "0em" }],
        h4: ["1.5rem", { lineHeight: "1.3", letterSpacing: "0em" }],
        h5: ["1.25rem", { lineHeight: "1.4", letterSpacing: "0em" }],
        h6: ["1rem", { lineHeight: "1.5", letterSpacing: "0.05em" }],
        body: ["1rem", { lineHeight: "1.6", letterSpacing: "0em" }],
        small: ["0.875rem", { lineHeight: "1.5", letterSpacing: "0em" }],
        caption: ["0.75rem", { lineHeight: "1.5", letterSpacing: "0em" }],
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        marquee: "marquee 40s linear infinite",
        "marquee-reverse": "marquee-reverse 40s linear infinite",
      },
      spacing: {
        "section-sm": "4rem",
        "section-md": "8rem",
        "section-lg": "12rem",
      },
      borderRadius: {
        card: "1rem",
        button: "0.5rem",
      },
      boxShadow: {
        card: "0 10px 30px -10px rgba(0, 0, 0, 0.05), 0 4px 10px -5px rgba(0, 0, 0, 0.02)",
      },
    },
  },
  plugins: [],
};
export default config;
