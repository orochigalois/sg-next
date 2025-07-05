import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-orbitron)", "ui-sans-serif", "system-ui"],
        orbitron: ["var(--font-orbitron)"],
      },
    },
  },
  plugins: [],
};

export default config;
