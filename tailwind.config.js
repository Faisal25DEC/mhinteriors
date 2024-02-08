/** @type {import('tailwindcss').Config} */
const defaultTheme = require('tailwindcss/defaultTheme');

module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primaryC: '#D24545',
        secondaryC: '#A94438',
        tertiaryC: '#E6BAA3',
        bgLight: '#E4DEBE',
        bgPrimary: '#D24545',
        bgSecondary: '#A94438',
        textPrimary: 'white',
        textSecondary: '#232323',
        bgGold: '#FFBB5C',
      },
      screens: {
        sc560: '560px',
        maxSc360: { max: '360px' },
        sc600: '600px',
        sc800: '800px',
        sc1200: '1200px',
        ...defaultTheme.screens,
      },
    },
  },
  plugins: [],
};
