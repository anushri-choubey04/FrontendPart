/** @type {import('tailwindcss').Config} */
import forms from "@tailwindcss/forms";
import typography from "@tailwindcss/typography";

export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
  extend: {
    
    colors: {
      primary: '#FAF3E4',
      'charcoal-light': '#2C2C2C',
      gold: {
        500: '#D4AF37',
        600: '#BFA130',
      },
    },
    backgroundImage: {
      'hero-gradient': 'linear-gradient(135deg, hsl(35 36% 55%), hsl(35 40% 70%), hsl(35 36% 55%))',
    },
    
},

},

  plugins: [forms, typography],
};