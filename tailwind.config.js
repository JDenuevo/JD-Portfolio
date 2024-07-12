/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,vue}",
    './node_modules/preline/preline.js',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#00d9ff',
        'primary-hover': '#00b8d1',
      },
    },
  },
  plugins: [
    require('preline/plugin'),
  ],
}

