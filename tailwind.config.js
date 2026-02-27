/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#fff9ed',
        surface: '#fffdf7',
        text: '#1f2a30',
        muted: '#5d6b70',
        accent: '#ff6b35',
        highlight: '#00a896',
        border: '#efddc4',
      },
      fontFamily: {
        display: ['"Baloo 2"', 'cursive'],
        body: ['Manrope', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px rgba(45, 30, 20, 0.1)',
      },
      keyframes: {
        reveal: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        reveal: 'reveal 600ms ease-out both',
      },
    },
  },
  plugins: [],
};
