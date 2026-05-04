import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        "china-red": "#C8102E",
        paper: "#F8F4EB",
        ink: "#1B1B1B",
        gold: "#C9A24B",
        jade: "#2E7D5B",
      },
      fontFamily: {
        "serif-zh": ["var(--font-noto-serif-sc)", "serif"],
        "serif-ru": ["var(--font-noto-serif)", "serif"],
        "sans-zh": ["var(--font-noto-sans-sc)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        "prose-wide": "72ch",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.6s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
