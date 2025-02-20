import type { Config } from "tailwindcss";
import defaultTheme from 'tailwindcss/defaultTheme'
import prelinePlugin from 'preline/plugin'

export default {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/widgets/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/shared/ui/**/*.{js,ts,jsx,tsx,mdx}",
    "node_modules/preline/dist/*.js",
  ],
  theme: {
    screens: {
      xsm: '480px',

      sm: '640px',
      // => @media (min-width: 640px) { ... }

      md: '790px',
      // => @media (min-width: 768px) { ... }

      lg: '1024px',
      // => @media (min-width: 1024px) { ... }

      xl: '1280px',
      // => @media (min-width: 1280px) { ... }

      //'2xl': '1536px',
      // => @media (min-width: 1536px) { ... }
      col1: '328px',
      col2: '540px',
      col3: '928px',
      col4: '1024px',

      swiper1: '477px',
      swiper2: '745px',
      swiper3: '1000px',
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
        'brand-green': '#6d974c',
        'brand-violet': '#6D5390',
        'footer': '#493C5C',
        'brand-white': '#FCF9F7',
        'footer-light': '#9F9EC0',
        'footer-dark': '#8D829D',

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

        'filter-on': '#c36739',
        'filter-off': '#eeecea',
      },
      spacing: {
        '13': '3.379rem'
      },
      // borderRadius: {
      //   '4xl': '2rem',
      // }
      gridTemplateColumns: {
        // Simple 16 column grid
       // '16': 'repeat(16, minmax(0, 1fr))',

        // Complex site-specific column configuration
        //'expert-teaser': 'minmax(100px, 182px) 200px minmax(900px, 1fr) 100px',
        'expert-teaser': 'minmax(100px, 182px) 1fr',
      },

      gridTemplateRows: {
      },

      animation: {
        'ping-slow': 'ping 1.2s linear infinite',
        'pulse-fast': 'pulse 1s linear infinite',
        'spin-slow': 'spin 3s linear infinite',
        'spin-loading': 'spin 10s linear infinite',
      }
    },
  },
  plugins: [
    prelinePlugin,
  ],
} satisfies Config;
