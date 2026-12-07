/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './planes/**/*.html',
    './*.html',
    './assets/js/**/*.js'
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#07130F',
          950: '#040D09',
          900: '#081711',
          800: '#0D2118',
          700: '#153024',
          600: '#1E4031'
        },
        brand: {
          50: '#F6FCE9',
          100: '#ECF8D1',
          200: '#D8F2A3',
          300: '#B9EC60',
          400: '#A4E536',
          500: '#84CC16',
          600: '#68A60E',
          700: '#4F7D11',
          800: '#3E6314',
          900: '#345315'
        },
        cream: '#F6F7F0',
        porcelain: '#FCFDF8',
        sand: '#EEF1E6',
        sage: '#E3E9DB',
        fern: '#2B5D45',
        moss: '#5E6D62',
        clay: '#E87967'
      },
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Sora', 'Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      fontSize: {
        '10xl': '9rem'
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem'
      },
      boxShadow: {
        soft: '0 20px 60px -24px rgba(7, 19, 15, 0.28)',
        panel: '0 30px 80px -32px rgba(7, 19, 15, 0.45)',
        glow: '0 20px 60px -24px rgba(185, 236, 96, 0.55)'
      },
      screens: {
        xs: '420px'
      }
    }
  },
  plugins: []
};
