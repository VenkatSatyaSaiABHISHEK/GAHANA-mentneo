/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Clash Display"', "system-ui", "sans-serif"],
        sans: ['"Satoshi"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      colors: {
        accent: {
          DEFAULT: "#1E40AF",
        },
        stone: {
          DEFAULT: "#F7F7F5",
        },
        obsidian: {
          DEFAULT: "#0C0C0E",
        },
      },
    },
  },
  plugins: [],
};
