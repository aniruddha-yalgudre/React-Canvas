import { themeTokens } from './src/config/theme.js';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: themeTokens.colors,
      fontFamily: themeTokens.fontFamily,
      fontSize: themeTokens.fontSize,
      keyframes: themeTokens.keyframes,
      animation: themeTokens.animation,
      spacing: themeTokens.spacing,
    },
  },
  plugins: [],
};
