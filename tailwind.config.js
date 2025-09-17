export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

  theme: {
    extend: {
      fontSize: {
        playButtonText: "clamp(0.85rem, 0.3rem + 2vw, 1.68rem)",
        playText: "clamp(0.85rem, 0.3rem + 2vw, 2.3rem)",
        gameName: "clamp(0.85rem, 0.3rem + 2vw, 1.875rem)",
        gameButton: "clamp(0.85rem, 0.3rem + 2vw, 1.25rem)",
        gameScoure: "clamp(0.85rem, 0.3rem + 2vw, 1.2rem)",
        gameMessage: "clamp(0.85rem, 0.3rem + 2vw, 2.5rem)",
        gameVs: "clamp(0.85rem, 0.3rem + 2vw, 1.25rem)",
        gameText: "clamp(0.85rem, 0.3rem + 2vw, 1.2rem)",
        gameButtonPlayer: "clamp(0.85rem, 0.4rem + 1.5vw, 1.56rem)",
      },
      spacing: {
        "pbtn-w": "clamp(3.75rem, 2rem + 8vw, 10.5rem)",
        "pbtn-h": "clamp(2.5rem, 1.5rem + 4vw, 5.6rem)",
        "gbtn-w": "clamp(3.75rem, 2rem + 8vw, 10.6rem)",
        "gbtn-h": "clamp(2.5rem, 1.5rem + 5vw, 3.75rem)",
      },
    },
  },

  plugins: [],
};
