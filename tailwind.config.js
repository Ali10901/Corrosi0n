/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    screens:{
      'xs': "550px", // [375px to 760px]
      'sm': "760px", // [760ppx to 1024px]
      'md': "1024px", // [1024px to 1336px]
      'lg': "1336px", // [1336px to 1600px]
      'xl': "1600px", // [1600px to 1920px]
      "2xl": "1920px", // [1920px to so on.]
    },
    extend: {
      screen:{
        'xs': "550px",
      },
      boxShadow: {
        'shade': 'box-shadow: 0px 0px 15px 0px rgb(216, 217, 214)',
        
      },
      backgroundImage: {
        
      },
      colors: {
        primaryYellow: "#fcd900",
        secondaryOrange: "#ff6e03",
        TextColor: "#000000",
        LightText: "##898686",
      },
      fontFamily: {
        sofiaSans: ["Sofia Sans", "sans-serif", "font-normal", "non-italic"],
        solvay: ["Solway", "serif", "font-normal", "non-italic"],
        oregla: ["Orelega One", "serif", "font-normal", "non-italic"],
        poppins: ["Poppins", "sans-serif", "font-normal", "non-italic"],
        openSans: ["Open Sans", "sans-serif", "font-normal", "non-italic"],
        rederessed: ["Redressed", "cursive", "font-normal", "non-italic"],
        PottaOne: ["Potta One", "system-ui", "font-normal", "non-italic"],
        Righteous: ["Righteous", "sans-serif", "font-normal", "non-italic"],
        Inter: ["Inter", "font-normal", "non-italic"],
        Roboto: ["Roboto","serif","font-normal","non-italic"]
      },
    },
  },
  plugins: [],
};


