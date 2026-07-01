/** @type {import('tailwindcss').Config} */
// Tailwind config — register the brand palette so we can use
// classes like `bg-beige`, `text-brown`, `border-brown`, etc.
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        beige: "#D8C4BD", // soft beige — page background / light surfaces
        brown: "#6D5C59", // dusty brown — text / primary buttons / accents
      },
      fontFamily: {
        display: ["Space Grotesk", "ui-sans-serif", "system-ui"],
        sans: ["Inter", "ui-sans-serif", "system-ui"],
      },
      keyframes: {
        // Fade up on mount — used for staggered hero/card entrances
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        // Subtle floating for icons / decorative dots
        floatY: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        // Animated gradient sweep for shiny text
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        // Blinking caret for the typewriter role
        blink: { "0%,100%": { opacity: 1 }, "50%": { opacity: 0 } },
      },
      animation: {
        "fade-in-up": "fadeInUp .7s cubic-bezier(.2,.7,.2,1) both",
        "float-slow": "floatY 5s ease-in-out infinite",
        shimmer: "shimmer 4s linear infinite",
        blink: "blink 1s steps(2) infinite",
      },
    },
  },
  plugins: [],
};
