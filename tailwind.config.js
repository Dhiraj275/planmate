/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#FF9C01",
          100: '#E18A00'
        },
        secondary: {
          DEFAULT: "#161622",
          light: '#1E1E2D',
          200: "#363641"
        },
        black: {
          DEFAULT: "#000",
          100: "#1E1E2D",
          200: "#232533",
        },
        gray: {
          200: "#CDCDE0",
          300: '#d3cece',
          400: "#B1B1B1",
          500: "#7A7A7A",
          600: "#6D6C6C"
        },
        error: {
          DEFAULT: "#DC3545"
        },
        success: {
          DEFAULT: "#28A745",
          100: "#1FBD43"
        }
      },
      fontFamily: {
        pthin: ["Poppins-Thin", "sans-serif"],
        pextralight: ["Poppins-ExtraLight", "sans-serif"],
        plight: ["Poppins-Light", "sans-serif"],
        pregular: ["Poppins-Regular", "sans-serif"],
        pmedium: ["Poppins-Medium", "sans-serif"],
        psemibold: ["Poppins-SemiBold", "sans-serif"],
        pbold: ["Poppins-Bold", "sans-serif"],
        pextrabold: ["Poppins-ExtraBold", "sans-serif"],
        pblack: ["Poppins-Black", "sans-serif"],
      },
    },
    screens: {
      'mobile': '425px',
    },
  },
  plugins: [],
};