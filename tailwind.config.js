/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: "#0b0908",
        cocoa: "#211714",
        cream: "#fff8ec",
        harvest: "#d8a84f",
        olive: "#7f8a4b",
        terracotta: "#b7653f",
        plum: "#4c1768",
      },
      fontFamily: {
        display: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Plus Jakarta Sans", "Arial", "sans-serif"],
      },
      boxShadow: {
        glow: "0 24px 80px rgba(0, 0, 0, 0.38)",
        gold: "0 18px 48px rgba(216, 168, 79, 0.22)",
      },
    },
  },
  plugins: [],
};
