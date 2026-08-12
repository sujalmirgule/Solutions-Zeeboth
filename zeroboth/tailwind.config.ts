import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#07090D",
          surface: "#0D1117",
          raised: "#11151C",
        },
        border: {
          DEFAULT: "#1D232D",
          subtle: "#161B22",
        },
        ink: {
          primary: "#F5F7FA",
          secondary: "#9CA3AF",
          muted: "#6B7280",
        },
        brand: {
          DEFAULT: "#3D63FF",
          soft: "#5B7BFF",
          dim: "#1B2A66",
        },
        cyan: {
          accent: "#22D3EE",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "system-ui",
          "sans-serif",
        ],
        display: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "system-ui",
          "sans-serif",
        ],
        mono: [
          "JetBrains Mono",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
      maxWidth: {
        content: "1280px",
      },
      keyframes: {
        "orbit-spin": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "orbit-slow": "orbit-spin 60s linear infinite",
        "orbit-slower": "orbit-spin 90s linear infinite reverse",
        "fade-up": "fade-up 0.6s ease-out forwards",
      },
    },
  },
  plugins: [],
};
export default config;
