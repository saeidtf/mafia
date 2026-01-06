/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        mafia: {
          // Dark theme colors
          dark: '#0f0f1e',
          darker: '#080812',
          card: '#1a1a2e',
          'card-hover': '#252540',
          border: '#2d2d44',
          'border-light': '#3d3d5c',
          text: '#e8e8f0',
          muted: '#a0a0b8',
          primary: '#6366f1',
          'primary-dark': '#4f46e5',
          'primary-light': '#818cf8',
          accent: '#fbbf24',
          'accent-dark': '#f59e0b',
          success: '#10b981',
          danger: '#ef4444',
          warning: '#f59e0b',
          info: '#3b82f6',
        },
      },
      fontFamily: {
        sans: ['Vazirmatn', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

