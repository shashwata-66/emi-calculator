/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F8F6EF",
        ledger: {
          DEFAULT: "#E4EEE0",
          dark: "#D6E4D1",
        },
        ink: {
          DEFAULT: "#1C2541",
          light: "#3A4A6B",
          faint: "#6B7694",
        },
        brass: {
          DEFAULT: "#A6752C",
          light: "#C99A4E",
        },
        brick: {
          DEFAULT: "#9C3B2E",
          light: "#C2584A",
        },
        rule: "#C9C2A8",
      },
      fontFamily: {
        slab: ["'Roboto Slab'", "serif"],
        sans: ["'Inter'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      backgroundImage: {
        "ledger-lines":
          "repeating-linear-gradient(0deg, transparent, transparent 27px, #C9C2A855 28px)",
      },
    },
  },
  plugins: [],
}

