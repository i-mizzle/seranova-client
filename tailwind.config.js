/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: '#faf7f2',
        grey: '#6B7D7D',
        'shadow-grey': '#2D2A32',
        'deep-mocha': '#4E342E',
        'toasted-almond': '#CE8E6A',
      },
    },
  },
  plugins: [],
}
