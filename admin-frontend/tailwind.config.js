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
          DEFAULT: '#15372B',
          950: '#10271F',
          900: '#15372B',
          800: '#1C493A',
          700: '#235C4A',
        },
        ivory: {
          DEFAULT: '#F8F6F0',
          50: '#FFFFFF',
          100: '#FDFBF7',
          200: '#F8F6F0',
          300: '#ECE8DD',
        },
        gold: {
          DEFAULT: '#C5A04A',
          hover: '#B59240',
          light: '#DFBF73',
          dark: '#9E7E32',
        },
        sage: {
          DEFAULT: '#DCE6DD',
          light: '#EAF0EB',
          dark: '#BDCDBD',
        },
        charcoal: {
          DEFAULT: '#282B28',
          900: '#1C1F1C',
          800: '#282B28',
          700: '#3A3E3A',
        },
        muted: '#77786F',
        brand: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
          950: '#052e16',
        }
      }
    },
  },
  plugins: [],
}
