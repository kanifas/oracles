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
        'brand-white': '#FCF9F7',
        'footer-light': '#c1ae91',
        'footer-dark': '#ab8d60',

        'trusts1': '#5c5652',
        'trusts2': '#ead7c7',
        'trusts3': '#b59f7f',
        'trusts4': '#f2e8e0',

        'types1': '#e1d1c5',
        'types2': '#f2e8e0',
        'types3': '#5c5652',
        'types4': '#c1ae91',
        'types5': '#f2e8e0',
        'types6': '#6f6964',
        'types7': '#b59f7f',
        'types8': '#e1d1c5',
      },
      spacing: {
        '13': '3.379rem'
      },
      // borderRadius: {
      //   '4xl': '2rem',
      // }
    },
  },
  plugins: [],
} satisfies Config;
