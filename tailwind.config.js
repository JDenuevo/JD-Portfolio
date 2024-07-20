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
        slate: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
        },
      },
      backgroundImage: {
        'light-gradient': 'linear-gradient(to bottom, #f1f5f9, #e2e8f0)',
        'dark-gradient': 'linear-gradient(to bottom, #0f172a, #1e293b)',
      },
    },
  },
  plugins: [
    require('preline/plugin'),
  ],
}
