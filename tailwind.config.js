/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        transwaysBlue: '#002B5B',
        transwaysOrange: '#FF7900',
      },
    },
  },
  plugins: [],
}