/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./public/**/*.html",
    "./public/js/**/*.js",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#1e3a5f",
        gold: "#c9a84c",
      },
    },
  },
  plugins: [],
};
