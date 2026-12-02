/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: '#0B2545',
        navyDark: '#071930',
        marine: '#0A5376',
        indigo: '#0B2545',
        violet: '#0A5376',
        teal: '#0D859C',
        tealLight: '#139BB3',
        ink: '#0B2545',
        muted: '#475569',
        grayLight: '#64748B',
        bgTop: '#F1F6FA',
        bgMid: '#EBF3F9',
        bgBot: '#E6F6F9',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(100deg, #0B2545 0%, #0A5376 50%, #0D859C 100%)',
      },
      boxShadow: {
        'card': '0 20px 50px -18px rgba(11, 37, 69, 0.16)',
        'btn-primary': '0 14px 30px -10px rgba(11, 37, 69, 0.42)',
        'btn-ghost': '0 4px 14px -6px rgba(11, 37, 69, 0.15)',
        'podium': '0 30px 60px -20px rgba(11, 37, 69, 0.35), inset 0 2px 0 #fff',
        'card-hover': '0 24px 44px -18px rgba(13, 133, 156, 0.25)',
        'glow-indigo': '0 0 40px rgba(13, 133, 156, 0.25)',
      }
    },
  },
  plugins: [],
}