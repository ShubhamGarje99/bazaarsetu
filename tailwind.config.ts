import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(130 20% 98%)",
        foreground: "hsl(130 50% 5%)",
        primary: {
          DEFAULT: "hsl(142 76% 25%)",
          foreground: "hsl(0 0% 100%)",
        },
        secondary: {
          DEFAULT: "hsl(35 92% 55%)",
          foreground: "hsl(0 0% 100%)",
        },
        muted: {
          DEFAULT: "hsl(130 15% 92%)",
          foreground: "hsl(130 20% 40%)",
        },
        accent: {
          DEFAULT: "hsl(35 92% 55%)",
          foreground: "hsl(0 0% 100%)",
        },
        card: {
          DEFAULT: "hsl(0 0% 100%)",
          foreground: "hsl(130 50% 5%)",
        },
        border: "hsl(130 15% 88%)",
        ring: "hsl(142 76% 25%)",
        dark: {
          background: "hsl(224 71% 4%)",
          foreground: "hsl(210 20% 96%)",
          card: "hsl(224 50% 10%)",
          border: "hsl(224 30% 18%)",
        },
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        soft: "0 4px 24px -4px hsl(130 20% 80% / 0.5)",
        glass: "0 8px 32px -8px hsl(130 20% 60% / 0.2)",
        glow: "0 0 20px -4px hsl(142 76% 25% / 0.3)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
