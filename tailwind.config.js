/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        brand: {
          canvas: '#04080B',
          surface: '#0A171F',
          cyan: '#1CF5FC',
          cyanMid: '#2ADDE2',
          sky: '#42CAFC',
          blue: '#46C2FF',
        },
      },
      boxShadow: {
        glow: '0 0 28px rgba(28, 245, 252, 0.18)',
        'glow-cta': '0 8px 24px rgba(42, 221, 226, 0.25)',
      },
    },
  },
  plugins: [],
};
