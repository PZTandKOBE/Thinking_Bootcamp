/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        younger: { bg: '#FFF8E1', primary: '#FFB74D', secondary: '#4DB6AC', text: '#5D4037', accent: '#FF7043' },
        older: { bg: '#0F172A', 'bg-dark': '#1E293B', primary: '#38BDF8', card: '#1E293B', text: '#F8FAFC', accent: '#818CF8' }
      }
    },
  },
  plugins: [],
}