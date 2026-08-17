import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1180px",
        "2xl": "1320px",
      },
    },
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0b0a08",
          50: "#f6f5f3",
          100: "#e8e5df",
          200: "#c9c3b7",
          300: "#a89f8e",
          400: "#7d7364",
          500: "#5a5245",
          600: "#413b32",
          700: "#2f2a24",
          800: "#1c1916",
          900: "#121110",
          950: "#0b0a08",
        },
        gold: {
          DEFAULT: "#cd9a4a",
          50: "#fbf4e7",
          100: "#f5e5c4",
          200: "#eccf94",
          300: "#e2b566",
          400: "#d7a655",
          500: "#cd9a4a",
          600: "#ab7c37",
          700: "#84602c",
          800: "#5d4522",
          900: "#3a2c18",
        },
        cream: "#f4efe6",
        ember: "#c1663a",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      backgroundImage: {
        "radial-fade":
          "radial-gradient(circle at top, rgba(205,154,74,0.18), transparent 60%)",
      },
      boxShadow: {
        glow: "0 0 60px -12px rgba(205,154,74,0.45)",
        card: "0 20px 45px -20px rgba(0,0,0,0.6)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "fade-up": "fade-up 0.7s ease forwards",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
