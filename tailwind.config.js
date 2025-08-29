/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      colors: {
        "custom-blue": "#000000",
        "dark-blue": "#030A74",
        "custom-orange": "#FFAC12",
        "custom-darkBlue": "#04107F",
        "custom-lightBlue": "#DFE7FE",
        "custom-lightBlack": "#303030",
        // "custom-orange": "#167DD8",
        // "new-blue": "#187CC0",
        // "custom-baby-blue": "#92c0e9",
        // "light-blue": "#449ae8",
      },
    },
  },
  plugins: [],
};
