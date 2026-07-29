import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

const color = (name: string) => `hsl(var(--gera-${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        background: color("background"),
        foreground: color("foreground"),
        card: color("card"),
        "card-foreground": color("card-foreground"),
        muted: color("muted"),
        "muted-foreground": color("muted-foreground"),
        primary: color("primary"),
        "primary-foreground": color("primary-foreground"),
        secondary: color("secondary"),
        "secondary-foreground": color("secondary-foreground"),
        accent: color("accent"),
        "accent-foreground": color("accent-foreground"),
        border: color("border"),
        input: color("input"),
        ring: color("ring")
      },
      borderRadius: {
        xl: "calc(var(--gera-radius) + 4px)",
        lg: "var(--gera-radius)",
        md: "calc(var(--gera-radius) - 4px)"
      },
      boxShadow: {
        soft: "0 8px 30px -12px rgb(15 23 42 / .18)",
        card: "0 1px 2px rgb(15 23 42 / .04), 0 10px 28px -18px rgb(15 23 42 / .22)",
        glow: "0 14px 36px -12px rgb(99 102 241 / .55)"
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(18px)" },
          to: { opacity: "1", transform: "translateY(0)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-7px)" }
        },
        shimmer: {
          from: { transform: "translateX(-120%)" },
          to: { transform: "translateX(220%)" }
        }
      },
      animation: {
        "fade-up": "fade-up .65s cubic-bezier(.2,.75,.25,1) both",
        float: "float 4.5s ease-in-out infinite",
        shimmer: "shimmer 2.8s ease-in-out infinite"
      }
    }
  },
  plugins: [
    plugin(({ addBase }) => {
      addBase({
        ":root": {
          "--gera-background": "0 0% 100%",
          "--gera-foreground": "222 47% 8%",
          "--gera-card": "0 0% 100%",
          "--gera-card-foreground": "222 47% 8%",
          "--gera-muted": "215 28% 96%",
          "--gera-muted-foreground": "215 16% 45%",
          "--gera-primary": "221 83% 53%",
          "--gera-primary-foreground": "0 0% 100%",
          "--gera-secondary": "266 89% 58%",
          "--gera-secondary-foreground": "0 0% 100%",
          "--gera-accent": "214 100% 97%",
          "--gera-accent-foreground": "221 83% 48%",
          "--gera-border": "214 24% 89%",
          "--gera-input": "214 24% 89%",
          "--gera-ring": "221 83% 53%",
          "--gera-radius": "14px"
        },
        "*, *::before, *::after": { borderColor: "hsl(var(--gera-border))" },
        html: { scrollBehavior: "smooth" },
        body: {
          backgroundColor: "hsl(var(--gera-background))",
          color: "hsl(var(--gera-foreground))",
          WebkitFontSmoothing: "antialiased"
        },
        "button, a": { WebkitTapHighlightColor: "transparent" },
        "::selection": { background: "hsl(var(--gera-primary) / .18)" },
        ":focus-visible": {
          outline: "2px solid hsl(var(--gera-ring))",
          outlineOffset: "2px"
        },
        "@media (prefers-reduced-motion: reduce)": {
          html: { scrollBehavior: "auto" },
          "*, *::before, *::after": {
            animationDuration: ".01ms !important",
            animationIterationCount: "1 !important",
            transitionDuration: ".01ms !important"
          }
        }
      });
    })
  ]
};

export default config;
