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
        gold: "#D4A843",
        "gold-light": "#F5E6C0",
        navy: "#0D1B2E",
        "navy-mid": "#1A2D4A",
        "navy-light": "#243B5C",
        teal: "#1DBFA0",
        "teal-light": "#E1F5EE",
      },
      fontFamily: {
        head: ["Sora", "sans-serif"],
        body: ["DM Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
