/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/styles/**/*.scss',
    './src/components/**/*.module.scss',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fef7f5',
          100: '#fdeee9',
          200: '#fad5c9',
          300: '#f5b39e',
          400: '#e8957a',
          500: '#D97757',
          600: '#C45A3A',
          700: '#a34830',
          800: '#853c2a',
          900: '#6e3426',
        },
        secondary: {
          50: '#f8f8f8',
          100: '#f0f0f0',
          200: '#e4e4e4',
          300: '#d1d1d1',
          400: '#b4b4b4',
          500: '#9a9a9a',
          600: '#818181',
          700: '#6a6a6a',
          800: '#5a5a5a',
          900: '#4d4d4d',
        },
        dark: {
          50: '#f5f5f5',
          100: '#e0e0e0',
          200: '#a0a0a0',
          300: '#6d6d6d',
          400: '#4d4d4d',
          500: '#3d3d3d',
          600: '#2d2d2d',
          700: '#1a1a1a',
          800: '#121212',
          900: '#0a0a0a',
        }
      },
      animation: {
        'slide-in-right': 'slideInRight 0.5s ease-out',
        'slide-in-left': 'slideInLeft 0.5s ease-out',
        'fade-in': 'fadeIn 0.3s ease-out',
        'fade-in-up': 'fadeInUp 0.4s ease-out',
      },
      keyframes: {
        slideInRight: {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideInLeft: {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
