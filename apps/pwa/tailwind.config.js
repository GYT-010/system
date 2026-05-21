/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        pixel: {
          background: '#FFFDF8',
          surface: '#FFFFFF',
          warm: '#FFF7EC',
          line: '#D9D3C7',
          ink: '#2C2A27'
        }
      }
    }
  },
  plugins: []
};
