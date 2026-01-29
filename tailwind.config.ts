import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brass: {
          DEFAULT: '#C5A54E',
          light: '#D4B85A',
          dark: '#A68A3A',
        },
        background: {
          DEFAULT: '#FFFFFF',
          cream: '#FAFAF8',
          specialty: '#1A1A1A',
        },
        foreground: {
          DEFAULT: '#0D0D0D',
          inverted: '#FFFFFF',
        },
        muted: '#6B6B6B',
        border: '#E8E8E6',
        dark: '#1A1A1A',
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Cormorant Garamond', 'serif'],
        sans: ['var(--font-montserrat)', 'Montserrat', 'sans-serif'],
      },
      fontSize: {
        'hero-mobile': ['2.5rem', { lineHeight: '1.1' }],
        'hero-desktop': ['4.5rem', { lineHeight: '1.1' }],
        'section-mobile': ['1.75rem', { lineHeight: '1.2' }],
        'section-desktop': ['2.5rem', { lineHeight: '1.2' }],
      },
      spacing: {
        'safe-bottom': 'env(safe-area-inset-bottom)',
        'safe-top': 'env(safe-area-inset-top)',
        'safe-left': 'env(safe-area-inset-left)',
        'safe-right': 'env(safe-area-inset-right)',
      },
      boxShadow: {
        'brass-glow': '0 0 20px rgba(197, 165, 78, 0.4)',
        'brass-glow-lg': '0 0 30px rgba(197, 165, 78, 0.6)',
      },
      backdropBlur: {
        glass: '12px',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease forwards',
        'slide-in-right': 'slideInRight 0.3s ease forwards',
        'slide-out-right': 'slideOutRight 0.3s ease forwards',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        slideOutRight: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
