/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#D4AF37',
          light: '#E8C766',
          dark: '#A8822A',
        },
        ink: {
          DEFAULT: '#0D0D0D',
          secondary: '#1B1B1B',
          card: '#161616',
        },
        leaf: '#1F3D2B',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['Poppins', 'sans-serif'],
      },
      borderRadius: {
        luxe: '18px',
        'luxe-lg': '22px',
      },
      boxShadow: {
        gold: '0 0 24px -6px rgba(212,175,55,0.45)',
        'gold-lg': '0 0 40px -8px rgba(212,175,55,0.55)',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #E8C766 0%, #D4AF37 45%, #A8822A 100%)',
        'gold-line': 'linear-gradient(90deg, transparent, #D4AF37, transparent)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        shimmer: 'shimmer 3s linear infinite',
        floaty: 'floaty 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
