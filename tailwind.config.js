/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          creme: '#F5F5DC', // Beige/Off-white
          mocha: '#6D3B07', // Deep dark chocolate brown
          accent: '#D47E30', // Spice orange-brown
          muted: '#6F4E37', // Medium-dark brown
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      letterSpacing: {
        widest: '.25em',
      }
    },
  },
  plugins: [],
}
