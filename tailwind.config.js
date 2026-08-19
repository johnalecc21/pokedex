/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Poppins"', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          DEFAULT: '#2E75E6',
          dark: '#1E5FCC',
        },
      },
      maxWidth: {
        app: '430px',
      },
      keyframes: {
        'pokeball-spin': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'pokeball-bounce': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      animation: {
        'pokeball-spin': 'pokeball-spin 1s linear infinite',
        'pokeball-bounce': 'pokeball-bounce 0.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
