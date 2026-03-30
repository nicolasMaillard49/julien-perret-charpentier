import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './composables/**/*.{js,ts}',
    './app.vue',
  ],
  theme: {
    extend: {
      colors: {
        wood: {
          50:  '#fdf6f0',
          100: '#f8e8d8',
          200: '#f0c9a0',
          300: '#e8a868',
          400: '#D2691E',   // bois chaleureux principal
          500: '#b85a18',
          600: '#8B4513',   // brun profond
          700: '#6b3410',
          800: '#4a240b',
          900: '#2a1406',
        },
        dark: {
          DEFAULT: '#0A0A0A',
          800: '#141414',
          700: '#1a1a1a',
          600: '#222222',
          500: '#2a2a2a',
          400: '#333333',
          300: '#444444',
        },
        cream: {
          DEFAULT: '#F5F5F0',
          100: '#FAFAF8',
          200: '#F0EFE8',
          300: '#E5E3D8',
        },
      },
      fontFamily: {
        serif:  ['Playfair Display', 'Georgia', 'serif'],
        sans:   ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '7xl': ['4.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        '8xl': ['6rem',   { lineHeight: '1',   letterSpacing: '-0.03em' }],
        '9xl': ['8rem',   { lineHeight: '1',   letterSpacing: '-0.04em' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '128': '32rem',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        'wood':    '0 4px 24px -4px rgba(139, 69, 19, 0.3)',
        'wood-lg': '0 8px 40px -8px rgba(139, 69, 19, 0.5)',
        'dark':    '0 20px 60px -10px rgba(0, 0, 0, 0.8)',
        'card':    '0 2px 20px rgba(0,0,0,0.08), 0 1px 4px rgba(0,0,0,0.06)',
        'card-hover': '0 20px 60px rgba(0,0,0,0.15), 0 4px 16px rgba(0,0,0,0.1)',
      },
      animation: {
        'fade-up':     'fadeUp 0.7s ease forwards',
        'fade-in':     'fadeIn 0.6s ease forwards',
        'slide-right': 'slideRight 0.7s ease forwards',
        'counter':     'counter 2s ease-out forwards',
        'shimmer':     'shimmer 2s infinite',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideRight: {
          '0%':   { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      transitionDuration: {
        '400': '400ms',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
} satisfies Config
