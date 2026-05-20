/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cafeOscuro: {
          DEFAULT: '#5D4037',
          light: '#6D4C41',
        },
        cafeMedio: {
          DEFAULT: '#6D4C41',
          dark: '#5D4037',
          light: '#8D6E63',
        },
        cafeClaro: '#A1887F',
        crema: '#F5F0E8',
        cafe: {
          DEFAULT: '#6D4C41',
          oscuro: '#5D4037',
          claro: '#A1887F',
          medio: '#6D4C41',
        },
      },
    },
  },
  plugins: [],
};
