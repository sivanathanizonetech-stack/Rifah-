/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sandal: {
          DEFAULT: '#E8D3B1',
          light: '#F8F0E3',
          deep: '#DEC196',
          muted: '#DFC7A0',
        },
        gold: {
          antique: '#C18A32',
          metallic: '#D4AF37',
          shimmer: '#E8CA64',
          bronze: '#9D6C21',
        },
        brown: {
          deep: '#593719',
          chocolate: '#382313',
          warm: '#724924',
        },
        ivory: {
          soft: '#FFF9ED',
        },
      },
      fontFamily: {
        cormorant: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        playfair: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Manrope"', '"Inter"', 'system-ui', 'sans-serif'],
        arabic: ['"Amiri"', '"Noto Naskh Arabic"', 'serif'],
      },
      boxShadow: {
        gold: '0 12px 40px -12px rgba(193, 138, 50, 0.25)',
        'gold-lg': '0 24px 60px -16px rgba(56, 35, 19, 0.18), 0 8px 24px -8px rgba(193, 138, 50, 0.22)',
        card: '0 10px 30px -10px rgba(56, 35, 19, 0.10)',
      },
    },
  },
  plugins: [],
};
