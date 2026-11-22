/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        neu: {
          bg: "#eef2f7",
          surface: "#eef2f7",
          dark: "#181b24",
          darkCard: "#1f2430",
          text: "#334155",
          heading: "#1e293b",
          muted: "#64748b",
          shadowLight: "#ffffff",
          shadowDark: "#c8d0dc",
          coral: "#ff5745",
          coralEnd: "#f6416c",
          coralOrange: "#ff7e5f",
          accent: "#ff5858",
        },
      },
      boxShadow: {
        // Standard Neumorphic extruded shadow
        'neu-flat': '8px 8px 18px rgba(166, 180, 200, 0.6), -8px -8px 18px #ffffff',
        'neu-flat-sm': '4px 4px 10px rgba(166, 180, 200, 0.5), -4px -4px 10px #ffffff',
        'neu-flat-lg': '14px 14px 28px rgba(166, 180, 200, 0.55), -14px -14px 28px #ffffff',
        // Inset / Sunken shadow for inputs, active buttons, troughs
        'neu-pressed': 'inset 4px 4px 8px rgba(166, 180, 200, 0.6), inset -4px -4px 8px #ffffff',
        'neu-pressed-sm': 'inset 2px 2px 5px rgba(166, 180, 200, 0.5), inset -2px -2px 5px #ffffff',
        // Dial / Knob multi-layer shadow
        'neu-dial': '12px 12px 24px rgba(166, 180, 200, 0.6), -12px -12px 24px #ffffff, inset 2px 2px 4px #ffffff',
        // Coral / Accent buttons
        'neu-coral': '0 8px 20px rgba(255, 87, 69, 0.35), 6px 6px 14px rgba(166, 180, 200, 0.5), -6px -6px 14px #ffffff',
        'neu-coral-active': 'inset 3px 3px 6px rgba(0, 0, 0, 0.25), 0 2px 8px rgba(255, 87, 69, 0.3)',
        // Dark card neumorphic shadow (like dark card in reference image)
        'neu-dark-panel': '12px 12px 28px rgba(166, 180, 200, 0.5), -10px -10px 24px #ffffff',
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-outfit)", "system-ui", "sans-serif"],
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "float-delayed": "float 7s ease-in-out 2s infinite",
        "float-slow": "float 9s ease-in-out 1s infinite",
        "pulse-subtle": "pulseSubtle 3s ease-in-out infinite",
        "spin-slow": "spin 25s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseSubtle: {
          "0%, 100%": { opacity: "0.85", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.03)" },
        },
      },
    },
  },
  plugins: [],
};
