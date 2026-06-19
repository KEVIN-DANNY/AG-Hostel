/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F5F0EA",
        "cream-dark": "#EDE5DA",
        terracotta: {
          DEFAULT: "#A0522D",
          dark: "#8A4526",
          light: "#C97B53",
        },
        ink: "#2E2620",
        muted: "#8A8074",
      },
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
