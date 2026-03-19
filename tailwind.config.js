/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#FFFFFF',
          secondary: '#F7F7F7',
        },
        primary: {
          DEFAULT: '#FF385C',
          hover: '#E31C5F',
        },
        text: {
          primary: '#222222',
          secondary: '#717171',
        },
        border: '#E5E5E5',
      },
      borderRadius: {
        'airbnb': '12px',
        'airbnb-lg': '20px',
      },
      boxShadow: {
        'airbnb': '0 6px 16px rgba(0,0,0,0.08)',
        'airbnb-hover': '0 12px 24px rgba(0,0,0,0.12)',
      },
      fontFamily: {
        sans: ['Inter', 'SF Pro Display', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
