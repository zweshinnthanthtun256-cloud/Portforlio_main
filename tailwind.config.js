/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          primary: '#0a0e1a',
          secondary: '#0f1528',
          card: 'rgba(255, 255, 255, 0.04)',
        },
        accent: {
          purple: '#8b5cf6',
          'purple-light': '#a78bfa',
          'purple-dark': '#7c3aed',
          cyan: '#06b6d4',
          'cyan-light': '#22d3ee',
          'cyan-dark': '#0891b2',
        },
        slate: {
          850: '#0f172a',
          950: '#020617',
        }
      },
      backgroundImage: {
        'gradient-purple-cyan': 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
        'gradient-purple-cyan-hover': 'linear-gradient(135deg, #7c3aed, #0891b2)',
      },
      boxShadow: {
        'glow-purple': '0 0 24px rgba(139, 92, 246, 0.35)',
        'glow-cyan': '0 0 24px rgba(6, 182, 212, 0.25)',
        'glow-purple-lg': '0 0 40px rgba(139, 92, 246, 0.4)',
      },
    },
  },
  plugins: [],
}