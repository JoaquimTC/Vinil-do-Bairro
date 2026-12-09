/** @type {import('tailwindcss').Config} */
export default {
  // Parte 1: a diretiva `content` aponta para o index.html e para todos os arquivos da pasta src
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {},
  },
  plugins: [],
}
