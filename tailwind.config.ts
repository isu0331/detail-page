import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#C9A962',
          light: '#D4BC7E',
          dark: '#A68B4B',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        elegant: ['var(--font-elegant)', 'sans-serif'],
      },
      transitionDuration: {
        '1500': '1500ms',
      },
    },
  },
  plugins: [],
};

export default config;
