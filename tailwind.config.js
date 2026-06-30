/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0D1321",
        panel: "#141C2E",
        panel2: "#1B2540",
        paper: "#F4F1E9",
        teal: "#2EC4B6",
        amber: "#FF9F4A",
        slate: "#8C9AA6",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
    },
  },
  plugins: [],
}

module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  safelist: [
    "bg-gradient-to-r",
    "from-teal-400",
    "to-sky-400",
    "from-teal-400",
    "shadow-[0_8px_24px_rgba(56,189,210,0.35)]",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
