/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    colors: {
      transparent: "transparent",
      background: "var(--background)",
      foreground: "var(--foreground)",
      ink: "var(--ink)",
      card: "var(--card)",
      muted: "var(--muted)",
      "muted-foreground": "var(--muted-foreground)",
      haze: "var(--haze)",
      line: "var(--line)",
      "line-strong": "var(--line-strong)",
      accent: "var(--accent)",
      "accent-text": "var(--accent-text)",
      "accent-soft": "var(--accent-soft)",
    },
    borderRadius: {
      none: "0",
      sm: "0.125rem",
      DEFAULT: "var(--radius)",
      md: "var(--radius)",
      lg: "var(--radius)",
      xl: "var(--radius)",
      "2xl": "var(--radius)",
      "3xl": "var(--radius)",
      full: "9999px",
    },
    boxShadow: {
      sm: "none",
      DEFAULT: "none",
      md: "none",
      lg: "none",
      xl: "none",
      "2xl": "none",
      inner: "none",
      none: "none",
    },
    fontFamily: {
      reading: ["Songti SC", "STSong", "SimSun", "Noto Serif CJK SC", "serif"],
      sans: ["Geist Variable", "Inter", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "ui-sans-serif", "system-ui", "sans-serif"],
      mono: ["Geist Mono Variable", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      display: ["Anton", "Impact", "sans-serif"],
    },
    extend: {
      fontSize: {
        "footer-brand": "clamp(3.5rem, 10.75vw, 25rem)",
      },
      transitionTimingFunction: {
        premium: "var(--ease-premium)",
      },
      transitionDuration: {
        reveal: "900ms",
      },
    },
  },
  plugins: [],
}
