import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#12151B",
          surface: "#171A21",
          raised: "#1B1F28",
          border: "#262B36",
          borderSoft: "#1E222C",
        },
        gold: {
          DEFAULT: "#C9A15C",
          foreground: "#1A140B",
        },
        success: "#34D399",
        pending: "#F0B429",
        danger: "#EF6461",
        ink2: "#8B8D97",
        ink3: "#5B5D66",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      borderRadius: {
        card: "14px",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "confetti-fall": {
          "0%": { transform: "translateY(-10px) rotate(0deg)", opacity: "1" },
          "100%": { transform: "translateY(240px) rotate(280deg)", opacity: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) both",
        "confetti-fall": "confetti-fall 1.4s ease-in forwards",
      },
    },
  },
  plugins: [],
};

export default config;
