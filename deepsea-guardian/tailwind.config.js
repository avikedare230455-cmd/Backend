/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ocean: {
          900: '#010a15', // Deepest background
          800: '#0a1128', // Cards and panels
          700: '#142145', // Lighter panels / borders
        },
        bioluminescent: {
          cyan: '#00f3ff', // Highlights
          green: '#00ff87', // Sonar/Success
          blue: '#1e90ff',  // Secondary accents
        },
        alert: {
          red: '#ff2a2a', // Danger / Anomalies
          yellow: '#ffcc00', // Warnings
        }
      },
      animation: {
        'sonar-ping': 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
