/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#F72585", // Brand Pink
          hover: "#D41C70", // Darker shade for hover
          light: "#FCE4EC", // Light shade for backgrounds
          dark: "#C2185B", // Even darker
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
