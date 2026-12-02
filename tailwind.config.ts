import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#14161A', // text, borders, dark panels
        paper: '#F5F5F2', // page background
        card: '#FFFFFF',
        // amber: fills with ink text; use .text for amber-colored words
        detective: { DEFAULT: '#F2A900', text: '#7A4F00', tint: '#FFF4D6' },
        statplay: { DEFAULT: '#1F5BD8', tint: '#E3ECFC', light: '#8FB2F5' },
        causation: { DEFAULT: '#0F7A4E', tint: '#DDF1E7', light: '#7FD3A8' },
        correct: '#D6F0E3',
        wrong: '#FFE1D6',
      },
      fontFamily: {
        // Google Fonts: Archivo variable wdth 62..125, wght 400..900
        sans: ['Archivo', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: { offset: '8px 8px 0 #14161A' },
      borderWidth: { DEFAULT: '2px' },
    },
  },
  plugins: [],
} satisfies Config;
