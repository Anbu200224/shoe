/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', '"Inter"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        cobalt: '#0B46C8',
        charcoal: '#1A1A1A',
        tangerine: '#F36F21',
        offwhite: '#F4F4F2',
      },
    },
  },
  plugins: [],
};
