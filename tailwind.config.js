export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#09090b", // zinc-950
        surface: "#18181b", // zinc-900
        "surface-highlight": "#27272a", // zinc-800
        border: "#27272a", // zinc-800
        primary: "#eab308", // yellow-500
        "primary-foreground": "#000000",
        muted: "#a1a1aa", // zinc-400
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
}
