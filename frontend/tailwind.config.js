export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mystery: {
          dark: '#0a0a0a',
          card: '#1a1a1a',
          accent: '#e63946', // Red for danger/urgency
          gold: '#fbbf24',   // Gold for premium/hidden
          neon: '#10b981',   // Green for success/tech
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Orbitron', 'sans-serif'], // Futuristic/Tech font
      },
       animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
