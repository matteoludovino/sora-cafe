import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FFF8F2',
        parchment: '#F9E7D9',
        beige: '#EAD7C3',
        coffee: {
          DEFAULT: '#6F4E37',
          light: '#8B6347',
          dark: '#4A3525',
          muted: '#9B7B5A',
        },
        espresso: '#2C1A0E',
      },
      fontFamily: {
        serif: ['Poppins', 'system-ui', 'sans-serif'],
        sans: ['Poppins', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 30px rgba(111, 78, 55, 0.08)',
        card: '0 8px 40px rgba(111, 78, 55, 0.12)',
        glow: '0 0 40px rgba(111, 78, 55, 0.15)',
        float: '0 20px 60px rgba(111, 78, 55, 0.18)',
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      animation: {
        'steam-1': 'steamRise 2.2s ease-in-out infinite',
        'steam-2': 'steamRise 2.2s ease-in-out 0.4s infinite',
        'steam-3': 'steamRise 2.2s ease-in-out 0.8s infinite',
        'float': 'floatBob 3s ease-in-out infinite',
        'float-slow': 'floatBob 5s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
        'eq-bar': 'eqBar 0.8s ease-in-out infinite alternate',
        'shimmer': 'shimmer 1.5s infinite',
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'ping-once': 'pingOnce 0.6s ease-out forwards',
        'bounce-in': 'bounceIn 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards',
      },
      keyframes: {
        steamRise: {
          '0%': { opacity: '0', transform: 'translateY(0) scaleX(1)' },
          '20%': { opacity: '0.6' },
          '80%': { opacity: '0.2' },
          '100%': { opacity: '0', transform: 'translateY(-60px) scaleX(1.5)' },
        },
        floatBob: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        eqBar: {
          '0%': { height: '4px' },
          '100%': { height: '100%' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pingOnce: {
          '0%': { transform: 'scale(1)', opacity: '1' },
          '80%': { transform: 'scale(1.8)', opacity: '0' },
          '100%': { transform: 'scale(1.8)', opacity: '0' },
        },
        bounceIn: {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '60%': { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
    },
  },
  plugins: [],
};

export default config;
