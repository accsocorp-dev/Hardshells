/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts}'],
  theme: {
    extend: {
      colors: {
        navy: '#3C596E',
        navyDeep: '#2a3f4f',
        accent: '#F8B80D'
      }
    }
  }
};

