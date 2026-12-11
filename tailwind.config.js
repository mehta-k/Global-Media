
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          purple: "#A855F7",
          cyan: "#22D3EE",
          pink: "#F472B6",
          dark: "#080610",
        },
      },
      boxShadow: {
        neon: "0 0 25px rgba(168,85,247,0.25)",
        cyan: "0 0 25px rgba(34,211,238,0.25)",
      },
    },
  },
  plugins: [],
};
