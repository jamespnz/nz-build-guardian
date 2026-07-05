/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: { 950: '#020C1B' },
        silver: { 400: '#A8B2D1' }
      }
    },
  },
  plugins: [],
}