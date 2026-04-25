/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        xylo: {
          ink: '#06070A',
          coal: '#0E1015',
          panel: '#13161D',
          line: '#1F232C',
          accent: '#E6FF55',
          accent2: '#9CFF38',
          rose: '#FF6B6B',
          mute: '#7A8294',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 60px -10px rgba(230,255,85,0.35)',
        panel: '0 30px 80px -30px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.04)',
      },
    },
  },
  plugins: [],
};
