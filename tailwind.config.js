/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Markenfarben – abgeleitet aus Logo (Blatt) und Hintergrundgrafik
        cream: "#FEFDF8",
        paper: "#F7F1E3",
        ink: {
          DEFAULT: "#151413",
          soft: "#45413C",
          muted: "#6F6A62",
        },
        orange: {
          DEFAULT: "#FF9700",
          warm: "#F7931E",
          deep: "#A85600",
        },
        sun: "#FFCE00",
        ember: "#EF2D39",
      },
      fontFamily: {
        display: ['"Fraunces Variable"', "Georgia", "serif"],
        sans: ['"Manrope Variable"', "system-ui", "sans-serif"],
      },
      maxWidth: {
        site: "78rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) both",
        "fade-in": "fade-in 0.25s ease-out both",
      },
    },
  },
  plugins: [],
};
