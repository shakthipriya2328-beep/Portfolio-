/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#FFF5F9',
          100: '#FCE7F3',
          200: '#FBCFE8',
          300: '#F9A8D4',
        },
        rosegold: {
          light: '#F3D1D5',
          DEFAULT: '#D4959C',
          dark: '#B76E79',
        },
        magenta: {
          DEFAULT: '#DB2777',
          bright: '#EC4899',
          deep: '#BE185D',
        },
        charcoal: {
          DEFAULT: '#1F1722',
          soft: '#4A3747',
          muted: '#6B4F65',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'pink-soft': '0 10px 35px -10px rgba(219, 39, 119, 0.16)',
        'pink-glow': '0 18px 45px -12px rgba(236, 72, 153, 0.28)',
        'pink-card': '0 8px 30px rgba(190, 24, 93, 0.08)',
      },
    },
  },
  plugins: [],
}
