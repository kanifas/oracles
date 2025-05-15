import type { Metadata } from 'next'
import { Header, Footer } from '@/widgets'
import { fontConfig } from '@/shared/config'
import { TanQueryProvider } from '@/shared/providers/TanQueryProvider'

import './globals.css?v=5'

export const metadata: Metadata = {
  title: "Oracles",
  description: "Онлайн консультации с экспертами в области эзотерики",
  metadataBase: new URL('https://oracles.ru'),
  other: {
    "google-site-verification": "3AQn_mUCQ21V2Tn3d-jNxodoWshTnxMSc4XroNbB7Zo"
  },
  robots: "noindex, nofollow",
};

export default function RootLayout({
  children,
  auth
}: Readonly<{
  children: React.ReactNode,
  auth: React.ReactNode,
}>) {

  return (
    <html lang="en">
      <body
        className={`${fontConfig.variables} antialiased`}
      >
        {/* Yandex.Metrika counter */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script type="text/javascript" src="/scripts/yandex.metrics.js"></script>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <noscript><div><img src="https://mc.yandex.ru/watch/100045421" style={{position:'absolute', left:-9999}} alt="" /></div></noscript>

        <div className="
          grid
          grid-rows-[auto_auto_1fr_auto]
          min-h-screen
          font-[family-name:var(--font-proxima-nova-sans)]
        ">
          <div className="
            max-w-5xl
            mx-auto
            w-full
            px-4 md:px-0
            py-5
          ">
            <TanQueryProvider>
              <Header />
            </TanQueryProvider>
          </div>

          {/* <Divider /> */}
          {/* Это разделитель */}
          <div className="md:h-[1px] md:bg-gray-300 w-full" />

          <main className="
            px-4 md:px-0
            pb-8 md:pt-8
            max-w-5xl
            mx-auto
            w-screen
          ">
            <TanQueryProvider>
              {children}
            </TanQueryProvider>
            {auth}
          </main>

          <div className="">
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
