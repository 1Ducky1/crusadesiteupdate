import type { Config } from 'tailwindcss';
import animate from 'tailwindcss-animate';

const config: Config = {
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: '#c86432', // Rust orange
          foreground: '#ffffff',
        },
        accent: {
          DEFAULT: '#0f0a08', // Dark brown
          foreground: '#c86432',
        },
      },
      fontFamily: {
        heading: ['Orbitron', 'sans-serif'],
        body: ['Roboto Mono', 'monospace'],
      },
    },
  },
  plugins: [animate],
};

export default config;
