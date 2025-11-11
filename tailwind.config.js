/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // Violet Bloom theme colors (from screenshot)
        primary: {
          DEFAULT: '#7033ff',
          light: '#8f5aff',
          dark: '#5a1aff',
        },
        secondary: {
          DEFAULT: '#edf0f4',
          light: '#fdfdfd',
          dark: '#e2e6ea',
        },
        accent: {
          DEFAULT: '#e26bff',
          light: '#f1a2ff',
          dark: '#d340ff',
        },
        background: {
          DEFAULT: '#fdfdfd',
          card: '#ffffff',
          muted: '#f5f5f5',
        },
        foreground: {
          DEFAULT: '#080808',
          muted: '#525252',
          light: '#a0a0a0',
        },
        border: {
          DEFAULT: '#e7e7ee',
          light: '#f0f0f5',
        },
        muted: {
          DEFAULT: '#f5f5f5',
          foreground: '#525252',
        },
        // Chart colors
        chart: {
          1: '#7033ff',
          2: '#8f5aff',
          3: '#a675ff',
          4: '#bd90ff',
          5: '#d4abff',
        },
      },
      fontFamily: {
        // iOS uses SF Pro by default
      },
    },
  },
  plugins: [],
}

