/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,jsx,ts,tsx,mdx}',
    './components/**/*.{js,jsx,ts,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Markenfarben Bausch & Partners Logistics
        bnp: {
          green: '#113B24',
          gray: '#B4B4B4',
          gold: '#E2C015',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        // „serif"-Utility wird für Überschriften genutzt und ist auf die moderne
        // Heading-Sans (Manrope) gemappt – kein Serifen-Font mehr.
        serif: ['var(--font-heading)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
