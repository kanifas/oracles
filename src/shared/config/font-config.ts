import localFont from "next/font/local";

const proximaSans = localFont({
  src: [
    {
      path: '../assets/fonts/ProximaNova-Regular.woff',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../assets/fonts/ProximaNova-Bold.woff',
      weight: '700',
      style: 'normal'
    },
  ],
  variable: "--proxima-sans",
  weight: "100 900",
});

const angelicaSerif = localFont({
  src: "../assets/fonts/AngleciaProDisplay-Regular.woff",
  variable: "--angelica-serif",
  weight: "100 900",
});

const config = {
  variables: `${proximaSans.variable} ${angelicaSerif.variable}`
}

export default config;
