import type { Metadata } from 'next'
import { Header, Footer } from '@/widgets'
import { fontConfig } from '@/shared/config'
// import { QueryClient, dehydrate } from '@tanstack/react-query'
import TanQueryProvider from '@/shared/providers/QueryProvider'
import './globals.css'

export const metadata: Metadata = {
  title: "Oracles",
  description: "Онлайн консультации с экспертами в области эзотерики",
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
            {/* <Breadcrumbs key={Math.random()} pathname={pathname} /> */}

            <TanQueryProvider>
              {children}
            </TanQueryProvider>
          </main>

          <Footer />
          {auth}
        </div>
      </body>
    </html>
  );
}
