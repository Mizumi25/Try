/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./frames/**/*.html",
    "./scripts/**/*.js",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'var(--color-primary)',
        surface: 'var(--color-surface)',
        text: 'var(--color-text)',
        border: 'var(--color-border)',
      },
    },
  },
  plugins: [],
}
