/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A0A0A',
        charcoal: {
          DEFAULT: '#141414',
          light: '#1C1C1C',
          100: '#141414',
          200: '#1C1C1C',
        },
        steel: '#C0C0C0',
        bone: '#F5F5F5',
        accent: '#2B6A8F',
      },
      fontFamily: {
        heading: ['"Anton"', '"Bebas Neue"', 'Impact', 'sans-serif'],
        body: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        script: ['"Great Vibes"', 'cursive'],
      },
      backgroundImage: {
        chrome: 'linear-gradient(135deg, #8A8A8A 0%, #E5E5E5 50%, #8A8A8A 100%)',
        'chrome-bright': 'linear-gradient(135deg, #A8A8A8 0%, #FFFFFF 50%, #A8A8A8 100%)',
        'dark-radial': 'radial-gradient(circle at 50% 0%, rgba(192, 192, 192, 0.12) 0%, rgba(10, 10, 10, 0.96) 70%)',
      },
      boxShadow: {
        'silver-glow': '0 0 22px rgba(192, 192, 192, 0.14)',
        'silver-glow-strong': '0 0 32px rgba(229, 229, 229, 0.24)',
        'accent-glow': '0 0 18px rgba(43, 106, 143, 0.35)',
      },
      letterSpacing: {
        ultra: '0.22em',
      },
    },
  },
  plugins: [],
};
