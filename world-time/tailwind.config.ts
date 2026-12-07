import type { Config } from "tailwindcss";
export default {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { fontFamily: { digital: ["var(--font-digital)", "monospace"] } } },
  plugins: [],
} satisfies Config;
