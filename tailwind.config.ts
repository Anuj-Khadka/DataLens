import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1b1830', // text, dark panels (warm near-black)
        'ink-soft': '#5a5570', // muted body text
        paper: '#fff8f1', // warm page background (fallback; body uses a gradient)
        card: '#ffffff',
        line: '#efe6dd', // soft warm hairline border
        // amber: fills with ink text; .text for amber-colored words, .deep for gradients
        detective: { DEFAULT: '#F2A900', text: '#7A4F00', tint: '#FFF4D6', deep: '#FF7A1A' },
        statplay: { DEFAULT: '#1F5BD8', text: '#1D4ED8', tint: '#E3ECFC', light: '#8FB2F5', deep: '#2F5BD8' },
        causation: { DEFAULT: '#0F7A4E', text: '#0F766E', tint: '#DDF1E7', light: '#7FD3A8', deep: '#0F9E6A' },
        correct: '#D6F0E3',
        wrong: '#FFE1D6',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        card: '20px',
      },
      boxShadow: {
        soft: '0 10px 30px -14px rgba(60,40,20,0.22)',
        card: '0 18px 40px -20px rgba(60,40,20,0.28), 0 3px 10px -4px rgba(60,40,20,0.10)',
        lift: '0 26px 54px -24px rgba(40,25,70,0.45)',
      },
    },
  },
  plugins: [],
} satisfies Config;
