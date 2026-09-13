/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: '#04060c',
        ink: '#070b14',
        panel: '#0b1120',
        line: 'rgba(148,163,255,0.12)',
        accent: {
          DEFAULT: '#4f7cff',
          bright: '#6ea8ff',
          soft: '#8fb7ff',
          dim: '#24408f',
        },
        mist: '#94a3b8',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        widest2: '0.28em',
      },
      boxShadow: {
        glow: '0 0 24px rgba(79,124,255,0.35)',
        'glow-lg': '0 0 60px rgba(79,124,255,0.28)',
        card: '0 20px 60px -20px rgba(0,0,0,0.7)',
      },
      backgroundImage: {
        'hero-vignette':
          'radial-gradient(ellipse 80% 55% at 50% -10%, rgba(79,124,255,0.16), transparent 65%), radial-gradient(ellipse 60% 45% at 85% 110%, rgba(36,64,143,0.14), transparent 60%)',
      },
      animation: {
        'spin-slow': 'spin 22s linear infinite',
        float: 'float 7s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 3.2s ease-in-out infinite',
        shimmer: 'shimmer 1.8s linear infinite',
        marquee: 'marquee var(--marquee-duration, 38s) linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-400px 0' },
          '100%': { backgroundPosition: '400px 0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}