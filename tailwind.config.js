/** @type {import('tailwindcss').Config} */
const defaultTheme = require('tailwindcss/defaultTheme');

module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      customUtilities: {
        'overflow-y-hidden-important': {
          property: 'overflow-y',
          value: 'hidden !important',
        },
      },
      colors: {
        primaryC: '#e76589',
        secondaryC: '#A94438',
        tertiaryC: '#E6BAA3',
        bgLight: '#E4DEBE',
        bgPrimary: '#e76589',
        bgSecondary: '#8b8f9e',
        textPrimary: 'white',
        textSecondary: '#232323',
        bgGold: '#FFBB5C',
      },
      screens: {
        sc0: '0px',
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
