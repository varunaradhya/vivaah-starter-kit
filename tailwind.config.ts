import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Existing palette
        ink: '#30231f',
        rose: '#a85d58',
        cream: '#fbf7f1',
        gold: '#b58a52',
        // New Vivaah palette
        primary: '#8B0000', // deep maroon
        secondary: '#DAA520', // gold/amber
        background: '#F8F5F0', // warm ivory
        darkBg: '#2C1A4D', // indigo‑purple
        accent: '#C49A6F', // rose‑gold
      },
      fontFamily: {
        // Use Poppins for UI, keep display for headings if needed
        sans: ['Poppins', 'ui-sans-serif', 'system-ui'],
        display: ['Georgia', 'serif'],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
      },
      borderRadius: {
        xl: '1rem',
      },
      keyframes: {
        'cover-open': {
          '0%': { opacity: '0', transform: 'scale(0.8)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'cover-open': 'cover-open 0.6s ease-out forwards',
      },
    },
  },
  plugins: [],
};

export default config;
