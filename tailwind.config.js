/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'gym-black': '#050505',
        'gym-gray': '#111111',
        'gym-red': '#FF2E2E',
        'gym-lime': '#D9FF00',
      },
      fontFamily: {
        oswald: ['Oswald', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to bottom, rgba(5,5,5,0.3), rgba(5,5,5,1))',
      }
    },
  },
  plugins: [],
}
