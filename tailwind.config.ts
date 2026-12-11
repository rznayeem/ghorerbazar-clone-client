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
        primary: "var(--primary-color)",
        secondary: "var(--secondary-color)",
        canvas: "var(--canvas-color)",
        title: "var(--title-color)",
        body: "var(--body-color)",
        success: "var(--success-color)",
        danger: "var(--alert-color)",
        warning: "var(--warning-color)",
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "var(--font-hind)", "sans-serif"],
        display: ["var(--font-playfair)", "var(--font-hind)", "Georgia", "serif"],
        bengali: ["var(--font-hind)", "var(--font-jakarta)", "sans-serif"],
      },
      maxWidth: {
        store: "1320px",
      },
    },
  },
  plugins: [],
};

export default config;
