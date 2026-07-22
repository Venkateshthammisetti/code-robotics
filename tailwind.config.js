/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0E211D",
        surface: "#15332B",
        surface2: "#1C4038",
        copper: "#C9843C",
        signal: "#47E8C4",
        amber: "#FFB648",
        ink: "#F3F6F1",
        mute: "#8FA79F",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Plus Jakarta Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      keyframes: {
        blink: {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0.25 },
        },
        drift: {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "120px 120px" },
        },
      },
      animation: {
        blink: "blink 2.2s ease-in-out infinite",
        drift: "drift 14s linear infinite",
      },
      boxShadow: {
        glow: "0 0 24px rgba(71, 232, 196, 0.35)",
        copperGlow: "0 0 24px rgba(201, 132, 60, 0.25)",
      },
    },
  },
  plugins: [],
}
