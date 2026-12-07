/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          teal: {
            DEFAULT: "#0F9F90",
            hover: "#0B7A6E",
            light: "#EBF8F7",
            dark: "#08574F",
          },
          gold: {
            DEFAULT: "#D4AF37",
            hover: "#Bfa030",
            light: "#FDF9EA",
            dark: "#8C7120",
          },
          navy: {
            DEFAULT: "#0B1E36",
            light: "#183253",
            dark: "#060E1A",
            gray: "#2C3E55",
          },
          cream: "#FAF8F5",
        },
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        serif: ["var(--font-display)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      boxShadow: {
        'premium-gold': '0 10px 30px -10px rgba(212, 175, 55, 0.25)',
        'premium-teal': '0 10px 30px -10px rgba(15, 159, 144, 0.25)',
        'luxury': '0 20px 40px -15px rgba(11, 30, 54, 0.1)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
