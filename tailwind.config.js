/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Sora", "sans-serif"],
        body: ["Space Grotesk", "system-ui", "sans-serif"],
      },
      colors: {
        dark: {
          DEFAULT: "#0f1117",
          50: "#1a1d27",
          100: "#161821",
          200: "#1e2130",
          300: "#252838",
        },
        warm: {
          DEFAULT: "#b49c78",
          50: "#f5f0e8",
          100: "#e8dfd0",
          200: "#d4c5a8",
          300: "#c4b08a",
          400: "#b49c78",
          500: "#9a8360",
          600: "#7d6a4e",
        },
        sage: {
          DEFAULT: "#7d9f85",
          300: "#a3c4ab",
          400: "#7d9f85",
          500: "#628a6b",
        },
        muted: {
          DEFAULT: "#94a3b8",
          300: "#b0bfd0",
          400: "#94a3b8",
          500: "#7889a0",
        },
      },
      animation: {
        glow: "glow 3s ease-in-out infinite alternate",
      },
    },
  },
  plugins: [],
};
