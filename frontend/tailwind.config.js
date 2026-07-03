/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#14231F",        // deep pine-ink — primary text & darkest surface
        board: "#0E3B2E",      // chalkboard green — hero / nav surfaces
        boardsoft: "#1A4A3B",  // raised chalkboard surface
        chalk: "#FCFDFB",      // near-white
        mist: "#EEF2ED",       // cool page background
        marigold: "#FFB020",   // primary accent — CTAs, progress
        vermilion: "#E4572E",  // secondary accent — alerts, destructive
        khaki: "#8A9B8E",      // muted text on light
        chalkdim: "#B8CCC0",   // muted text on dark
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        body: ['"Public Sans"', "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        slate: "4px 4px 0 0 #14231F",
        slateSm: "2px 2px 0 0 #14231F",
      },
    },
  },
  plugins: [],
};
