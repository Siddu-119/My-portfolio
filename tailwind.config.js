/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  corePlugins: {
    preflight: false,
  },
  theme: {
    extend: {
      colors: {
        void: "#0a0a0f",
        surface: "#111118",
        accent: "#8b5cf6",
        "accent-light": "#a78bfa",
      },
      fontFamily: {
        sans: [
          "Plus Jakarta Sans",
          "Poppins",
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
