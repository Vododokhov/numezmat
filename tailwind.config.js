/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./src/styles.css",
  ],
  theme: {
    extend: {
      colors: {
        'apple-primary': '#1D1D1F',
        'apple-secondary': '#86868B',
        'apple-accent': '#0071E3',
        'apple-bg': '#F5F5F7',
        'apple-white': '#FFFFFF',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}