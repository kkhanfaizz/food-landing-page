// tailwind.config.js
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // optional custom
        orange: {
          500: "#ff7a00",
          600: "#ff6a00",
        },
      },
    },
  },
  plugins: [],
};
