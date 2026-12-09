import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: "#10233f",
        ink: "#17253b",
        muted: "#637086",
        paper: "#f6f8fb",
        accent: "#2969d5",
        line: "#dce3eb",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Arial", "sans-serif"],
        display: ["var(--font-manrope)", "Arial", "sans-serif"],
      },
      boxShadow: {
        soft: "0 20px 60px rgba(16, 35, 63, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
