/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#E07B39",
        secondary: "#6366F1",
        background: "#FEFDF8",
        ink: "#1C1917",
        surface: "#FFF7EE",
        admin: "#292524",
        success: "#16A34A",
        danger: "#DC2626"
      },
      fontFamily: {
        display: ["Outfit", "sans-serif"],
        body: ["Plus Jakarta Sans", "sans-serif"]
      },
      boxShadow: {
        soft: "0 20px 50px -28px rgba(28, 25, 23, 0.28)",
        lift: "0 30px 70px -30px rgba(99, 102, 241, 0.35)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" }
        },
        pulseSoft: {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.04)", opacity: "0.85" }
        }
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        "pulse-soft": "pulseSoft 2.2s ease-in-out infinite"
      }
    }
  },
  plugins: []
};
