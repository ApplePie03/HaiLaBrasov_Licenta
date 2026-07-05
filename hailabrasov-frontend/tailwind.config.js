/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brasov: {
          blue: "#1e3a8a",
          orange: "#f59e0b",
        },
      },
    },
  },
  plugins: [],
};
