/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--c-bg) / <alpha-value>)",
        surface: "rgb(var(--c-surface) / <alpha-value>)",
        surface2: "rgb(var(--c-surface-2) / <alpha-value>)",
        border: "rgb(var(--c-border) / <alpha-value>)",
        ink: "rgb(var(--c-ink) / <alpha-value>)",
        muted: "rgb(var(--c-muted) / <alpha-value>)",
        board: "rgb(var(--c-board) / <alpha-value>)",
        boardsoft: "rgb(var(--c-board-soft) / <alpha-value>)",
        chalk: "rgb(var(--c-chalk) / <alpha-value>)",
        marigold: "rgb(var(--c-marigold) / <alpha-value>)",
        vermilion: "rgb(var(--c-vermilion) / <alpha-value>)",
        emerald: "rgb(var(--c-emerald) / <alpha-value>)",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        body: ['"Inter"', "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
      },
      borderRadius: {
        sm: "8px",
        DEFAULT: "12px",
        lg: "16px",
        xl: "20px",
        "2xl": "28px",
      },
      boxShadow: {
        xs: "0 1px 2px rgb(20 24 21 / 0.04)",
        soft: "0 1px 2px rgb(20 24 21 / 0.04), 0 8px 24px -12px rgb(20 24 21 / 0.12)",
        card: "0 1px 1px rgb(20 24 21 / 0.03), 0 4px 12px -4px rgb(20 24 21 / 0.08), 0 16px 32px -16px rgb(20 24 21 / 0.10)",
        lift: "0 2px 4px rgb(20 24 21 / 0.04), 0 12px 24px -8px rgb(20 24 21 / 0.16), 0 24px 48px -20px rgb(20 24 21 / 0.18)",
        glow: "0 0 0 1px rgb(255 176 32 / 0.4), 0 8px 24px -6px rgb(255 176 32 / 0.35)",
        "glow-sm": "0 0 0 1px rgb(255 176 32 / 0.35), 0 0 16px 0 rgb(255 176 32 / 0.3)",
        popover: "0 4px 8px rgb(20 24 21 / 0.06), 0 16px 40px -8px rgb(20 24 21 / 0.22)",
      },
      backgroundImage: {
        mesh: "radial-gradient(60% 60% at 15% 15%, rgb(var(--c-marigold) / 0.20), transparent 60%), radial-gradient(50% 50% at 85% 25%, rgb(var(--c-emerald) / 0.35), transparent 60%), radial-gradient(70% 70% at 50% 100%, rgb(var(--c-board-soft) / 0.6), transparent 60%)",
      },
      fontSize: {
        "fluid-xs": "clamp(0.75rem, 0.72rem + 0.1vw, 0.8125rem)",
        "fluid-sm": "clamp(0.875rem, 0.85rem + 0.1vw, 0.9375rem)",
        "fluid-base": "clamp(1rem, 0.97rem + 0.15vw, 1.0625rem)",
        "fluid-lg": "clamp(1.125rem, 1.08rem + 0.2vw, 1.25rem)",
        "fluid-xl": "clamp(1.375rem, 1.3rem + 0.4vw, 1.625rem)",
        "fluid-2xl": "clamp(1.75rem, 1.6rem + 0.7vw, 2.25rem)",
        "fluid-3xl": "clamp(2.25rem, 1.95rem + 1.4vw, 3.25rem)",
        "fluid-4xl": "clamp(2.75rem, 2.3rem + 2.2vw, 4.25rem)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "toast-in": {
          "0%": { opacity: "0", transform: "translateY(16px) scale(0.96)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        "pop-in": {
          "0%": { opacity: "0", transform: "scale(0.96) translateY(-4px)" },
          "100%": { opacity: "1", transform: "scale(1) translateY(0)" },
        },
        "slide-down": {
          "0%": { opacity: "0", transform: "translateY(-8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in-right": {
          "0%": { opacity: "0", transform: "translateX(24px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "dot-fill": {
          "0%": { transform: "scale(0.4)", opacity: "0" },
          "60%": { transform: "scale(1.15)", opacity: "1" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "fade-up": "fade-up 500ms cubic-bezier(0.16,1,0.3,1) both",
        "fade-in": "fade-in 300ms ease-out both",
        "toast-in": "toast-in 280ms cubic-bezier(0.16,1,0.3,1) both",
        "pop-in": "pop-in 180ms cubic-bezier(0.16,1,0.3,1) both",
        "slide-down": "slide-down 200ms cubic-bezier(0.16,1,0.3,1) both",
        "slide-in-right": "slide-in-right 260ms cubic-bezier(0.16,1,0.3,1) both",
        shimmer: "shimmer 1.8s ease-in-out infinite",
        "dot-fill": "dot-fill 420ms cubic-bezier(0.34,1.56,0.64,1) both",
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin-slow 12s linear infinite",
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        smooth: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};
