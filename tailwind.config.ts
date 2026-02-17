import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Nora's calming palette - soft pastels that don't overstimulate
        nora: {
          lavender: "#E8D5F5",
          "lavender-deep": "#C9A4E0",
          sky: "#D4EAFC",
          "sky-deep": "#A8D4F7",
          mint: "#D0F0E0",
          "mint-deep": "#A0DFC0",
          peach: "#FCE4D6",
          "peach-deep": "#F5C6A8",
          sunshine: "#FFF3D4",
          "sunshine-deep": "#FFE49C",
          blush: "#FFD6E0",
          "blush-deep": "#FFB3C6",
          cream: "#FFF9F0",
          cloud: "#F5F0FF",
          night: "#2D2640",
          text: "#3D3552",
          "text-light": "#6B6280",
        },
      },
      fontFamily: {
        display: ["Fredoka", "Nunito", "sans-serif"],
        body: ["Nunito", "sans-serif"],
      },
      borderRadius: {
        bubbly: "1.5rem",
        cloud: "2rem",
      },
      boxShadow: {
        soft: "0 4px 20px rgba(200, 180, 220, 0.3)",
        glow: "0 0 20px rgba(200, 180, 220, 0.4)",
        card: "0 8px 30px rgba(200, 180, 220, 0.2)",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "float-slow": "float 8s ease-in-out infinite",
        "wiggle": "wiggle 1s ease-in-out",
        "pop": "pop 0.3s ease-out",
        "shimmer": "shimmer 2s linear infinite",
        "breathe": "breathe 4s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(0deg)" },
          "25%": { transform: "rotate(-3deg)" },
          "75%": { transform: "rotate(3deg)" },
        },
        pop: {
          "0%": { transform: "scale(0.95)", opacity: "0.8" },
          "50%": { transform: "scale(1.05)" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        breathe: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.02)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
