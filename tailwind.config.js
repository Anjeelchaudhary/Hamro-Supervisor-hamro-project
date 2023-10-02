/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      'sm': '640px',

      'md': '768px',

      'lg': '1024px',

      'xl': '1280px',

      '2xl': '1536px',
    },
    extend: {
      keyframes: {
          'to-right':{
            '0%':{transform: 'translateX(-150px)',},'100%':{transform: 'translateX(0px)'}
          },
          'to-up':{
            '0%':{transform: 'translateY(-150px)',},'100%':{transform: 'translateY(0px)'}
          },
      },
      colors : {
        primary:"#000",secondary : "#fff", accent : "#00FF00", danger : "#FF0000", warning : " #FCFC81", success : "#00FF00"
      }
    },
    animation:{
      'to-right':'to-right 1.2s ease-in',
      'to-up':'to-up 1.2s ease-in-out',
    }
  },
  plugins: [ require('tailwind-scrollbar'),],
}