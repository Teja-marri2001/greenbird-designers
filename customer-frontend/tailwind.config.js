/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f2f7f4',
          100: '#e1ede5',
          200: '#c5dcce',
          300: '#9dc2ac',
          400: '#6ea384',
          500: '#4a8563',
          600: '#386a4e',
          700: '#2e553f',
          800: '#274434',
          900: '#14271e',
          950: '#0a1610',
        },
        cream: '#FDFBF7',
        beige: '#F5EFEB',
        gold: {
          DEFAULT: '#D4AF37',
          light: '#E6CA65',
          dark: '#AA820A'
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'Cinzel', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
