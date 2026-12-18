import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          900: "#070B13",
          800: "#0C1422",
          700: "#111D30",
        },
        brand: {
          blue: "#246BCE",
          electric: "#398BFF",
          cyan: "#55D6FF",
        },
        fg: {
          DEFAULT: "#F4F7FC",
          muted: "#A5B2C5",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
      },
      letterSpacing: {
        editorial: "-0.035em",
      },
      keyframes: {
        orbit: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        orbit: "orbit 28s linear infinite",
        pulseSoft: "pulseSoft 2.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
