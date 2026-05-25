import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        surface: '#041926',
        panel: '#0b1624',
        accent: '#0ea5e9',
        medical: '#22c55e',
        shimmer: '#94a3b8',
      },
      boxShadow: {
        glow: '0 24px 90px rgba(15, 23, 42, 0.32)',
      },
      backgroundImage: {
        'soft-radial': 'radial-gradient(circle at top left, rgba(56, 189, 248, 0.12), transparent 35%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        fadeIn: 'fadeIn 0.7s ease-out both',
      },
    },
  },
  plugins: [],
}

export default config
