/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        safe: '#00ff88',
        moderate: '#ffaa00',
        risky: '#ff3355',
        'weather-blue': '#4488ff',
        'night-purple': '#7744ff',
        gold: '#ffd700',
        'bg-deep': '#080c1c',
        'bg-card': 'rgba(15, 23, 42, 0.7)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
