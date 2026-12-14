/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#faf6ee',
        linen: '#f1ebdf',
        forest: '#1f4d3a',
        gold: '#b8934a',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        snow: {
          '0%': { transform: 'translateY(-10vh) translateX(0)' },
          '50%': { transform: 'translateY(50vh) translateX(15px)' },
          '100%': { transform: 'translateY(110vh) translateX(-10px)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'none' },
        },
      },
      animation: {
        snow: 'snow linear infinite',
        fadeUp: 'fadeUp 0.9s ease-out both',
      },
    },
  },
  plugins: [],
};
