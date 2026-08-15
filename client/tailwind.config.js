/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        void: "#04151F",
        panel: "#082535",
        panel2: "#0D364B",
        turquoise: {
          DEFAULT: "#00D2B8",
          soft: "#5EEAD4",
          dim: "#047857",
        },
        ocean: {
          DEFAULT: "#0096C7",
          deep: "#0077B6",
          dark: "#03045E",
        },
        gold: {
          DEFAULT: "#FFB703",
          bright: "#FFD166",
        },
        coral: {
          DEFAULT: "#FF70A6",
          bright: "#FF2E9A",
        },
        pink: {
          DEFAULT: "#00D2B8",
          soft: "#5EEAD4",
          dim: "#047857",
        },
        magenta: "#0096C7",
        violet: "#0D9488",
        mist: "#F8FAFC",
        line: "#1A4356",
      },
      fontFamily: {
        display: ["Cinzel", "Outfit", "serif"],
        body: ["Outfit", "Space Grotesk", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      boxShadow: {
        glow: "0 0 28px rgba(0,210,184,0.55), 0 0 64px rgba(0,150,199,0.35)",
        "glow-sm": "0 0 14px rgba(0,210,184,0.4)",
        "glow-gold": "0 0 24px rgba(255,183,3,0.5)",
        "inner-glow": "inset 0 0 32px rgba(0,210,184,0.18)",
      },
      backgroundImage: {
        "grid-lines":
          "linear-gradient(rgba(0,210,184,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,210,184,0.06) 1px, transparent 1px)",
        "radial-fade": "radial-gradient(ellipse at center, rgba(0,210,184,0.16) 0%, rgba(4,21,31,0) 70%)",
        "ocean-gradient": "linear-gradient(135deg, #04151F 0%, #082535 50%, #004B63 100%)",
      },
      backgroundSize: {
        grid: "48px 48px",
      },
      keyframes: {
        flicker: {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0.85 },
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        wave: {
          "0%": { transform: "translateX(0) translateZ(0) scaleY(1)" },
          "50%": { transform: "translateX(-25%) translateZ(0) scaleY(0.85)" },
          "100%": { transform: "translateX(-50%) translateZ(0) scaleY(1)" },
        },
      },
      animation: {
        flicker: "flicker 3s ease-in-out infinite",
        floaty: "floaty 6s ease-in-out infinite",
        wave: "wave 12s linear infinite",
      },
    },
  },
  plugins: [],
};

