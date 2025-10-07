/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: { 
        emerald: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
        },
        /*primary: '#2ECC71',   // vert principal
        secondary: '#27AE60', // vert secondaire
        accent: '#16A085',    // accent vert/turquoise
        background: '#F5F7FA', // fond clair
        card: '#FFFFFF',      // cartes*/
      },
      fontFamily: {
        sans: ['"SF Pro Text"', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
};
