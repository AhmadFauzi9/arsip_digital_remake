/** @type {import('tailwindcss').Config} */
const { brand } = require("./src/theme/palette.cjs");

module.exports = {
  content: ["./src/**/*.{js,jsx,mjs}"],
  theme: { extend: { colors: { brand } } },
  plugins: [],
};
