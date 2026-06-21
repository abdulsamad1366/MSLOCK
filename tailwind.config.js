module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#D32F2F',      // Primary Action, Navbar
          'red-dark': '#B71C1C', // Hover state
          black: '#1A1A1A',    // Footer, Headings
          gold: '#C5A059',     // Luxury Accents
          'gold-light': '#D4AF37',
        },
        surface: {
          light: '#F4F4F4',    // Section backgrounds
          white: '#FFFFFF',
        }
      },
      fontFamily: {
        heading: ['Montserrat', 'sans-serif'],
        body: ['Roboto', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
