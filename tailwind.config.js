/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        career: {
          slate: '#64748B',
          sage: '#9CAF88',
          paper: '#F8F9F6',
          ink: '#263238',
          white: '#FFFFFF',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 60px rgba(38, 50, 56, 0.08)',
        card: '0 12px 32px rgba(38, 50, 56, 0.06)',
      },
    },
  },
  plugins: [],
};
