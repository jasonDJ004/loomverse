/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#8B4513', // SaddleBrown
          dark: '#5C4033', // DarkBrown
        },
        secondary: {
          DEFAULT: '#FFF8DC', // Cornsilk
        },
        accent: {
          DEFAULT: '#000080', // Navy
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
