/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        dark: '#0a0b0e',
        surface: {
          DEFAULT: '#111318',
          base: '#0a0b0e',
          card: '#111318',
          elevated: '#181b22',
        },
        card: '#111318',
        border: 'rgba(255, 255, 255, 0.08)',
        accent: {
          DEFAULT: '#38bdf8',
          hover: '#7dd3fc',
          glow: 'rgba(56, 189, 248, 0.15)',
        },
        muted: '#9ca3af',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        heading: ['Plus Jakarta Sans', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
