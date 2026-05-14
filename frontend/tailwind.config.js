/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: { 50: '#fefdf8', 100: '#fdf8ed', 200: '#faf0d7', 300: '#f5e2b3' },
        cocoa: { 400: '#8b5e3c', 500: '#6b4226', 600: '#4e2f18', 700: '#3b2210', 800: '#291608', 900: '#1a0e04' },
        gold: { 300: '#f5d87a', 400: '#e8c547', 500: '#d4a930' },
        rose: { 300: '#f7a8b0', 400: '#f07080', 500: '#e05060' },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Lato"', 'sans-serif'],
        accent: ['"Dancing Script"', 'cursive'],
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease-out',
        'fade-in': 'fadeIn 0.3s ease-out',
      },
      keyframes: {
        fadeUp: { '0%': { opacity: 0, transform: 'translateY(20px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        fadeIn: { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
      },
    },
  },
  plugins: [],
};
