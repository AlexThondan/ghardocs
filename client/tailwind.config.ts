import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0A0F1E',
        slatecard: '#111827',
        borderdark: '#1F2937',
        saffron: '#FF9933',
        orangeDeep: '#FF5722',
        textPrimary: '#F9FAFB',
        textSecondary: '#9CA3AF',
        greenIndia: '#138808'
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      },
      boxShadow: {
        glow: '0 0 40px rgba(255, 153, 51, 0.25)'
      },
      backgroundImage: {
        hero: 'linear-gradient(135deg, #0A0F1E 0%, #1a1040 100%)'
      }
    }
  },
  plugins: []
} satisfies Config;