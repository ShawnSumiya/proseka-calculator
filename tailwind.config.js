/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0f172a',
          dark: '#0a0f1f',
          light: '#1e293b',
        },
        mint: {
          DEFAULT: '#33CCBB',
          light: '#5DD5C7',
          dark: '#2AB3A3',
        },
      },
    },
  },
  plugins: [],
}

