import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './sections/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#0D47A1', light: '#E3F0FF' },
        accent: { DEFAULT: '#FF6B2C', light: '#FFF0E8' },
        dark: { DEFAULT: '#0a0e1a', 2: '#0d1228' },
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        mono: ['Space Mono', 'monospace'],
      },
      boxShadow: {
        glow: '0 20px 60px rgba(13, 71, 161, 0.22)',
      },
      animation: {
        'grid-move': 'gridMove 20s linear infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        gridMove: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-15%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
