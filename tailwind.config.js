/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
      fontSize: {
        /** Linear-style headline tracking */
        display: ["2.75rem", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
      },
      borderRadius: {
        ln: "6px",
      },
      boxShadow: {
        ln: "0 0 0 1px rgba(255,255,255,0.06), 0 2px 4px rgba(0,0,0,0.32)",
        "ln-lg":
          "0 0 0 1px rgba(255,255,255,0.06), 0 8px 32px rgba(0,0,0,0.45)",
      },
      colors: {
        ln: {
          bg: "#08090a",
          panel: "#0c0c0e",
          raised: "#101012",
          border: "rgba(255, 255, 255, 0.08)",
          fg: "#ececf1",
          muted: "#8a8f99",
          subtle: "#6b6f76",
          accent: "#5e6ad2",
          "accent-bright": "#6e7ce8",
          "accent-dim": "rgba(94, 106, 210, 0.12)",
          danger: "#eb5757",
          success: "#4cb782",
        },
      },
      backgroundImage: {
        "ln-glow":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(94,106,210,0.22), transparent 55%)",
        "ln-glow-side":
          "radial-gradient(ellipse 50% 40% at 100% 0%, rgba(94,106,210,0.12), transparent 50%)",
      },
      animation: {
        "ln-pulse": "ln-pulse 2.5s ease-in-out infinite",
      },
      keyframes: {
        "ln-pulse": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
      },
    },
  },
  plugins: [],
};
