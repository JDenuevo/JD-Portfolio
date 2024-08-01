/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // Enable dark mode via class
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,vue}",
    './node_modules/preline/preline.js',
  ],
  theme: {
    extend: {
      colors: {
        'dark-navy': '#0A0B10',
        'extra-light-gray': '#FEFEFE',
      },
    },
  },
  plugins: [
    require('preline/plugin'),
  ],
}
