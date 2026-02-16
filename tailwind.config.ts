import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        display: ['Bebas Neue', 'sans-serif'],
        body: ['Space Grotesk', 'sans-serif'],
        pixel: ['Press Start 2P', 'cursive'],
      },
      fontSize: {
        'hero': 'clamp(60px, 15vw, 180px)',
        'section-title': 'clamp(36px, 8vw, 96px)',
        'footer-city': 'clamp(28px, 5vw, 48px)',
        'footer-heading': 'clamp(20px, 3vw, 28px)',
        'footer-company': 'clamp(18px, 2.5vw, 22px)',
        'quote': 'clamp(16px, 2.5vw, 22px)',
        'nav-logo': 'clamp(16px, 2.5vw, 20px)',
        'body-lg': 'clamp(14px, 2vw, 18px)',
        'body-md': 'clamp(12px, 1.5vw, 14px)',
        'section-number': 'clamp(12px, 2vw, 14px)',
        'label': 'clamp(9px, 1.5vw, 11px)',
        'pixel-md': 'clamp(8px, 1.5vw, 10px)',
        'pixel-sm': 'clamp(8px, 1.2vw, 10px)',
        'pixel-xs': 'clamp(7px, 1vw, 8px)',
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        navy: {
          deep: "hsl(var(--navy-deep))",
          dark: "hsl(var(--navy-dark))",
          mid: "hsl(var(--navy-mid))",
          light: "hsl(var(--navy-light))",
        },
        pixel: {
          blue: "hsl(var(--pixel-blue))",
          purple: "hsl(var(--pixel-purple))",
          cyan: "hsl(var(--pixel-cyan))",
          green: "hsl(var(--pixel-green))",
          pink: "hsl(var(--pixel-pink))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
