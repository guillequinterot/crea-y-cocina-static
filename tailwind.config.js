module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Playfair Display", "serif"],
        body: ["Nunito Sans", "sans-serif"]
      },
      colors: {
        brandMint: "#7ac9b7",
        brandMintSoft: "#e2fff7",
        brandMintPale: "#f5fffc",
        brandDark: "#262b29",
        brandAqua: "#9aeadd",
        brandPink: "#f8b5bc",
        brandPeach: "#fabc8f",
        brandLemon: "#fed282",
        brandLime: "#c8e09f",
        brandTan: "#cb9f69"
      },
      boxShadow: {
        soft: "0 18px 70px rgba(0, 0, 0, 0.08)",
        glow: "0 0 55px rgba(255, 190, 217, 0.55)"
      }
    }
  }
};
