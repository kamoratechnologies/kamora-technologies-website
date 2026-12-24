/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Taken from the Kamora logo.
        navy: { DEFAULT: "#0d2340", deep: "#081729", soft: "#1b3a60" },
        gold: { DEFAULT: "#d6aa58", ink: "#7d5a1c" },
        mist: "#eef2f6",
        line: "#ccd6e0",
        slate: "#46566a",
      },
      fontFamily: {
        sans: ["Archivo Variable", "Segoe UI", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
