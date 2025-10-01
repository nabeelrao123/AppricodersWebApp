module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'app-red': 'var(--app-red)',
        'app-red-dark': 'var(--app-red-dark)'
      }
    },
  },
  plugins: [],
}