import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#1457A6",
          "blue-dark": "#0E4283",
          "blue-light": "#E8F0FA",
          navy: "#10243A",
          grey: "#F4F6F9",
          black: "#171717",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-inter)", "sans-serif"],
      },
      maxWidth: { container: "1280px" },
      boxShadow: {
        card: "0 1px 2px rgba(16,36,58,0.06), 0 8px 24px -8px rgba(16,36,58,0.12)",
        "card-hover": "0 2px 4px rgba(16,36,58,0.08), 0 20px 40px -12px rgba(20,87,166,0.25)",
      },
      backgroundImage: {
        "hero-overlay":
          "linear-gradient(90deg, rgba(16,36,58,0.92) 0%, rgba(16,36,58,0.72) 45%, rgba(16,36,58,0.25) 100%)",
        "image-overlay": "linear-gradient(180deg, rgba(16,36,58,0) 30%, rgba(16,36,58,0.85) 100%)",
      },
      keyframes: {
        "fade-up": { "0%": { opacity: "0", transform: "translateY(16px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
      },
      animation: { "fade-up": "fade-up 0.6s ease-out both" },
    },
  },
  plugins: [],
};
export default config;
