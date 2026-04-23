import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#6B0F3A",
        secondary: "#F5F0F2",
        accent: "#C13584",
      },
    },
  },
  plugins: [],
};

export default config;
