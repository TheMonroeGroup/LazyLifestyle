import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./utils/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: {
      sage: "#8A9A86", champagne: "#F7E7CE", cream: "#FDF8F0",
      chaos: "#FF2E93", charcoal: "#1A1A1A", ink: "#302B28"
    },
    fontFamily: { display: ["var(--font-playfair)", "Georgia", "serif"], sans: ["var(--font-jakarta)", "Arial", "sans-serif"] }
  }},
  plugins: []
};
export default config;
