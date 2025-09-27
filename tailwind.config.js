/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './client/index.html',
    './client/src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: '#38A169',
          blue: '#2C69D3',
          red: '#E53E3E',
          yellow: '#F6E05E',
          bg: '#F7FAFC',
          text: '#2D3748',
        },
      },
      boxShadow: {
        card: '0 4px 14px rgba(0,0,0,0.08)'
      },
      borderRadius: {
        card: '12px'
      }
    },
  },
  plugins: [],
}
