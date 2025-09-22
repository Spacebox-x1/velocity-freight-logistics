/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        orange: {
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
        },
        teal: {
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
        }
      },
      animation: {
        'bounce-slow': 'bounce-slow 4s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'float-delayed': 'float-delayed 3.5s ease-in-out infinite',
        'drift': 'drift 5s ease-in-out infinite',
        'pulse-delayed': 'pulse-delayed 2.5s ease-in-out infinite',
        'move-right': 'move-right 15s linear infinite',
        'move-left': 'move-left 12s linear infinite',
        'move-right-delayed': 'move-right-delayed 18s linear infinite',
        'grid-move': 'grid-move 20s linear infinite',
      },
      keyframes: {
        'bounce-slow': {
          '0%, 100%': { transform: 'translateY(0) rotate(12deg)' },
          '50%': { transform: 'translateY(-20px) rotate(12deg)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0) rotate(-6deg)' },
          '50%': { transform: 'translateY(-15px) rotate(-6deg)' },
        },
        'float-delayed': {
          '0%, 100%': { transform: 'translateY(0) rotate(-12deg)' },
          '50%': { transform: 'translateY(-25px) rotate(-12deg)' },
        },
        'drift': {
          '0%, 100%': { transform: 'translateX(0) rotate(45deg)' },
          '50%': { transform: 'translateX(30px) rotate(45deg)' },
        },
        'pulse-delayed': {
          '0%, 100%': { opacity: '0.2' },
          '50%': { opacity: '0.6' },
        },
        'move-right': {
          '0%': { left: '-10px' },
          '100%': { left: '100%' },
        },
        'move-left': {
          '0%': { right: '-10px' },
          '100%': { right: '100%' },
        },
        'move-right-delayed': {
          '0%': { left: '-10px' },
          '100%': { left: '100%' },
        },
        'grid-move': {
          '0%': { transform: 'translate(0, 0)' },
          '100%': { transform: 'translate(50px, 50px)' },
        },
      }
    },
  },
  plugins: [],
}
