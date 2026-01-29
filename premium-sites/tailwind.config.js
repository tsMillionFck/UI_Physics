export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        // Universal / Base
        sans: ['"Inter"', "sans-serif"],

        // Website 08 (S. K. Miller)
        display: ['"Archivo"', "sans-serif"],

        // Website 09 (Aleph)
        serif: ['"Playfair Display"', "serif"],

        // Website 10 (Redstone)
        "dm-sans": ['"DM Sans"', "sans-serif"],
        prata: ['"Prata"', "serif"],

        // Website 11 (Onyx)
        cormorant: ['"Cormorant Garamond"', "serif"],
        montserrat: ['"Montserrat"', "sans-serif"],
      },
      colors: {
        // Website 08
        green: "#0E3328",
        paper: "#F2F2F2",
        ink: "#0A0A0A",
        mist: "#9CA3AF",

        // Website 09
        obsidian: "#1A1A1A",
        sand: "#F5F0E1",
        bosphorus: "#002366",
        saffron: "#D4AF37",

        // Website 10 (Redstone)
        void: "#050505",
        charcoal: "#111111",
        crimson: "#991b1b",
        "mist-light": "#e5e5e5", // Renamed to avoid conflict if necessary, or reuse

        // Website 11 (Onyx)
        onyx: "#050505", // Same as void, can reuse or keep distinct
        "charcoal-dark": "#121212",
        gold: "#D4AF37", // Similar to saffron, but let's keep specific if needed
        cream: "#F5F5F0",
      },
      backgroundImage: {
        grid: "linear-gradient(to right, #00000008 1px, transparent 1px), linear-gradient(to bottom, #00000008 1px, transparent 1px)",
        noise: "url('https://grainy-gradients.vercel.app/noise.svg')",
      },
    },
  },
  plugins: [],
};
