/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Big Bass Crash theme - Water Blue / Fishing
        bigbass: {
          primary: '#0ea5e9',      // Sky blue (water)
          secondary: '#0284c7',    // Deeper blue
          accent: '#22c55e',       // Green (success/catch)
          gold: '#f59e0b',         // Gold (coins/jackpot)
          dark: '#0c1929',         // Deep ocean dark
          darker: '#060e17',       // Abyss dark
          water: '#0369a1',        // Ocean water
          foam: '#7dd3fc',         // Water foam/light
        }
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'swim': 'swim 3s ease-in-out infinite',
        'bubble': 'bubble 2s ease-in-out infinite',
        'wave': 'wave 2.5s ease-in-out infinite',
      },
      keyframes: {
        swim: {
          '0%, 100%': { transform: 'translateX(0) rotate(-3deg)' },
          '50%': { transform: 'translateX(10px) rotate(3deg)' },
        },
        bubble: {
          '0%, 100%': { transform: 'translateY(0) scale(1)', opacity: '0.8' },
          '50%': { transform: 'translateY(-8px) scale(1.1)', opacity: '1' },
        },
        wave: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        }
      }
    },
  },
  plugins: [],
}
