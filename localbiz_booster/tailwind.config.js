/** @type {import('tailwindcss').Config} */

// tailwind.config.js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        fadeInUp: {
          '0%': { opacity: 0, transform: 'translateY(40px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: 0, transform: 'translateY(-40px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        zoomIn: {
          '0%': { opacity: 0, transform: 'scale(0.95)' },
          '100%': { opacity: 1, transform: 'scale(1)' },
        },
      },
      animation: {
        fadeInUp: 'fadeInUp 0.8s ease-out',
        fadeInDown: 'fadeInDown 0.8s ease-out',
        zoomIn: 'zoomIn 0.6s ease-out',
      },
    },
    extend: {
  keyframes: {
    fadeInUp: {
      '0%': { opacity: 0, transform: 'translateY(40px)' },
      '100%': { opacity: 1, transform: 'translateY(0)' },
    },
  },
  animation: {
    fadeInUp: 'fadeInUp 0.8s ease-out',
  },
},

  },
  plugins: [],
}
