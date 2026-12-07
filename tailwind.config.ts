import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { ink: "#0F172A", primary: "#2563EB", emerald2: "#10B981", soft: "#FAFAFA", line: "#E6EAF2" },
      fontFamily: {
        sans: ["Inter", "Plus Jakarta Sans", "system-ui", "sans-serif"],
        display: ["Plus Jakarta Sans", "Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(15,23,42,.05), 0 8px 30px -12px rgba(37,99,235,.15)",
        pop: "0 20px 60px -20px rgba(37,99,235,.35)",
      },
    },
  },
  plugins: [],
};
export default config;
