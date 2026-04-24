import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        electric: {
          blue:    "#3B82F6",
          violet:  "#7C3AED",
          indigo:  "#4F46E5",
          cyan:    "#06B6D4",
          "blue-light": "#60A5FA",
        },
        dark: {
          bg:      "#050508",
          surface: "#0D0D14",
          card:    "#111120",
          border:  "#1E1E35",
          muted:   "#2A2A45",
          text:    "#C4C4D4",
        },
      },
      fontFamily: {
        sans:  ["'Inter'", "system-ui", "sans-serif"],
        mono:  ["'JetBrains Mono'", "monospace"],
        display: ["'Inter'", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-electric":
          "linear-gradient(135deg, #3B82F6 0%, #7C3AED 50%, #06B6D4 100%)",
        "gradient-card":
          "linear-gradient(135deg, rgba(59,130,246,0.08) 0%, rgba(124,58,237,0.05) 100%)",
        "grid-pattern":
          "linear-gradient(rgba(59,130,246,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.06) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      animation: {
        "gradient-shift": "gradientShift 8s ease infinite",
        float:   "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4,0,0.6,1) infinite",
        "fade-up": "fadeUp 0.6s ease-out",
      },
      keyframes: {
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%":      { backgroundPosition: "100% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-8px)" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
      },
      boxShadow: {
        "glow-blue":   "0 0 30px rgba(59,130,246,0.3)",
        "glow-violet": "0 0 30px rgba(124,58,237,0.3)",
        "glow-card":   "0 0 20px rgba(79,70,229,0.15)",
        "inner-glow":  "inset 0 1px 0 rgba(255,255,255,0.05)",
      },
    },
  },
  plugins: [],
};

export default config;
