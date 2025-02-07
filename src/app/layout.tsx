import type { Metadata } from "next";
import { Header, Footer } from '@/widgets'
import { fontConfig } from '@/shared/config'
// import { QueryClient, dehydrate } from '@tanstack/react-query'
import TanQueryProvider from '@/shared/providers/QueryProvider'

import './globals.css'

// import PrelineScript from '@/shared/lib/PrelineScript'

export const metadata: Metadata = {
  title: "Oracles",
  description: "Онлайн консультации с экспертами в области эзотерики",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${fontConfig.variables} antialiased`}
      >
        
        <div className="
          grid
          grid-rows-[auto_1fr_auto]
          min-h-screen
          font-[family-name:var(--font-proxima-nova-sans)]
        ">
          <TanQueryProvider>
            <Header />
          </TanQueryProvider>

          <main className="
            row-start-2
            px-4 md:px-0
            pb-8
            max-w-5xl
            mx-auto
            w-screen
          ">
            <TanQueryProvider>
              {children}
            </TanQueryProvider>
          </main>
          
          <Footer />
        </div>

        {/* <PrelineScript /> */}
      </body>
    </html>
  );
}
