import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      transitionTimingFunction: {
        spring: "cubic-bezier(0.175, 0.885, 0.32, 1.275)",
      },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        "card-foreground": "#FAFAFA",
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        "popover-foreground": "#FAFAFA",
        primary: {
          DEFAULT: "#D4BCD2",
          foreground: "#1b1919",
        },
        secondary: {
          DEFAULT: "#8A7288",
          foreground: "#FAFAFA",
        },
        muted: {
          DEFAULT: "#2D2424",
          foreground: "#D4BCD2",
        },
        "muted-foreground": "#8A7288",
        accent: {
          DEFAULT: "#D4BCD2",
          foreground: "#1b1919",
        },
        "accent-foreground": "#1b1919",
        border: "#2D2424",
        input: "#2D2424",
        ring: "#D4BCD2",
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        chart: {
          "1": "#D4BCD2",
          "2": "#8A7288",
          "3": "#2D2424",
          "4": "#1b1919",
          "5": "#D4BCD2",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        heading: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-subtle":
          "linear-gradient(to bottom right, rgba(212, 188, 210, 0.05), rgba(45, 36, 36, 0.02))",
        "gradient-card":
          "linear-gradient(to bottom, rgba(138, 114, 136, 0.5), rgba(27, 25, 25, 0.5))",
        "gradient-main":
          "linear-gradient(135deg, #0a0909 0%, #4a3548 25%, #2d1f2b 75%, #1a1212 100%)",
      },
      boxShadow: {
        island:
          "0 0 0 1px rgba(39, 39, 42, 0.5), 0 8px 32px -8px rgba(0, 0, 0, 0.5)",
      },
      keyframes: {
        "fade-in": {
          "0%": {
            opacity: "0",
            transform: "translateY(10px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
        "fade-out": {
          "0%": {
            opacity: "1",
            transform: "translateY(0)",
          },
          "100%": {
            opacity: "0",
            transform: "translateY(10px)",
          },
        },
        ripple: {
          "0%, 100%": {
            transform: "translate(-50%, -50%) scale(1)",
          },
          "50%": {
            transform: "translate(-50%, -50%) scale(0.9)",
          },
        },
        shine: {
          "0%": { "background-position": "100%" },
          "100%": { "background-position": "-100%" },
        },
        marquee: {
          from: {
            transform: "translateX(0)",
          },
          to: {
            transform: "translateX(calc(-100% - var(--gap)))",
          },
        },
        "marquee-vertical": {
          from: {
            transform: "translateY(0)",
          },
          to: {
            transform: "translateY(calc(-100% - var(--gap)))",
          },
        },
      },
      animation: {
        "fade-in": "fade-in 0.3s ease-out",
        "fade-out": "fade-out 0.3s ease-out",
        ripple: "ripple var(--duration,2s) ease calc(var(--i, 0)*.2s) infinite",
        marquee: "marquee var(--duration) infinite linear",
        shine: "shine 5s linear infinite",
        "marquee-vertical": "marquee-vertical var(--duration) linear infinite",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
