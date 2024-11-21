import type { Config } from "tailwindcss";
import defaultTheme from 'tailwindcss/defaultTheme'

console.log(defaultTheme.colors)

export default {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/widgets/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/shared/ui/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      sm: '480px',
      md: '768px',
      lg: '976px',
      xl: '1440px',
    },
    extend: {
      fontFamily: {
        sans: ['var(--proxima-sans)', ...defaultTheme.fontFamily.sans],
        serif: ['var(--angelica-serif)', ...defaultTheme.fontFamily.serif],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        sienna: '#c36739',
        peach: '#f2e8e0',
        'brand-black': '#1e1d2b',
        'footer': '#1e1d2b',
        'footer-white': '#FCF9F7',
        'footer-light': '#c1ae91',
        'footer-dark': '#ab8d60',
      },
      // spacing: {
      //   '128': '32rem',
      //   '144': '36rem',
      // },
      // borderRadius: {
      //   '4xl': '2rem',
      // }
    },
  },
  plugins: [],
} satisfies Config;
