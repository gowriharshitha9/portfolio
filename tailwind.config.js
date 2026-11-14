/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        pixel: ['"Silkscreen"', 'monospace'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        pixel: '4px 4px 0px #09090B',
        'pixel-sm': '2px 2px 0px #09090B',
        'pixel-purple': '4px 4px 0px #4C3D75',
      },
    },
  },
  plugins: [],
};