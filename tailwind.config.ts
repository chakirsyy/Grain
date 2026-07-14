import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        grain: {
          50: "#f6f7f4",
          100: "#e9ece3",
          200: "#d3d9c7",
          300: "#b3bfa0",
          400: "#8fa176",
          500: "#6f8456",
          600: "#566843",
          700: "#445237",
          800: "#38432f",
          900: "#30392a",
        },
      },
    },
  },
  plugins: [],
};

export default config;
