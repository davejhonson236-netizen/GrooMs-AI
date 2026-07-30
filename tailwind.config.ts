import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f3f0ff",
          100: "#e5dbff",
          200: "#d0bfff",
          300: "#b197fc",
          400: "#9775fa",
          500: "#7c5cfc",
          600: "#6C5CE7",
          700: "#5a4bd1",
          800: "#4a3db5",
          900: "#3d3199",
        },
        accent: {
          50: "#e6fcf5",
          100: "#c3fae8",
          200: "#96f2d7",
          300: "#63e6be",
          400: "#38d9a9",
          500: "#20c997",
          600: "#00CEC9",
          700: "#0ca678",
          800: "#099268",
          900: "#087f5b",
        },
        dark: {
          900: "#050508",
          800: "#0a0a12",
          700: "#0f0f1a",
          600: "#14141f",
          500: "#1a1a28",
          400: "#222235",
          300: "#2a2a3f",
          200: "#3a3a50",
          100: "#8a8aa0",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      backgroundImage: {
        "aurora-gradient":
          "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(108,92,231,0.15) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 70% 20%, rgba(0,206,201,0.1) 0%, transparent 50%), radial-gradient(ellipse 70% 40% at 30% 30%, rgba(162,155,254,0.08) 0%, transparent 50%)",
        "card-gradient":
          "linear-gradient(135deg, rgba(108,92,231,0.08) 0%, rgba(0,206,201,0.04) 100%)",
        "cta-gradient":
          "linear-gradient(135deg, #6C5CE7 0%, #a29bfe 100%)",
        "glass-gradient":
          "linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)",
      },
      animation: {
        "aurora": "aurora 15s ease infinite",
        "aurora-slow": "aurora 25s ease infinite",
        "float": "float 6s ease-in-out infinite",
        "float-delayed": "float 6s ease-in-out 2s infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.8s ease-out forwards",
        "slide-in-right": "slideInRight 0.5s ease-out forwards",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "spin-slow": "spin 20s linear infinite",
      },
      keyframes: {
        aurora: {
          "0%, 100%": {
            transform: "translate(0px, 0px) scale(1)",
            opacity: "0.5",
          },
          "25%": {
            transform: "translate(10px, -10px) scale(1.05)",
            opacity: "0.7",
          },
          "50%": {
            transform: "translate(-5px, -15px) scale(0.95)",
            opacity: "0.4",
          },
          "75%": {
            transform: "translate(-10px, 5px) scale(1.02)",
            opacity: "0.6",
          },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 20px rgba(108,92,231,0.3)" },
          "100%": { boxShadow: "0 0 50px rgba(108,92,231,0.6), 0 0 100px rgba(108,92,231,0.2)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;