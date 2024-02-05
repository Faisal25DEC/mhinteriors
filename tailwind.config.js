/** @type {import('tailwindcss').Config} */
const defaultTheme = require("tailwindcss/defaultTheme");
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#323232",
        secondary: "#00B7AF",
        textSecDark: "#009E94",
        tertiary: "#DDFFFD",
        btnPrimary: "#FF1F5A",
        bgSecondary: "#F5F5F5",
        bgPrimary: "white",
      },
      screens: {
        sc560: "560px",
        maxSc360: { max: "360px" },
        sc600: "600px",
        sc800: "800px",
        sc1200: "1200px",
        ...defaultTheme.screens,
      },
    },
  },
  plugins: [],
};
