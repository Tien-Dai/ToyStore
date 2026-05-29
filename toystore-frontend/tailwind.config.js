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
          500: '#3563E9',
        },
        secondary: {
          300: '#90A3BF',
          400: '#C3D4E9',
          500: '#1A202C',
        },
        bg: {
          light: '#F6F7F9',
        }
      },
      borderRadius: {
        'morent': '10px',
      }
    },
  },
  plugins: [],
}