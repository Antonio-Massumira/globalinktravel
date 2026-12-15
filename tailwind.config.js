/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#0478fc",
          gold: "#ffc000",
          ink: "#092755",
          mist: "#f3f8ff",
        },
      },
      boxShadow: {
        card: "0 18px 50px rgba(9, 39, 85, 0.09)",
      },
    },
  },
  plugins: [],
};
