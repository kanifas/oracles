import type { Metadata } from "next";
import { Header, Footer } from '@/widgets'
import { fontConfig } from '@/shared/config'
import "./globals.css";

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
          <Header />

          <main className="px-4 pb-8 max-w-5xl mx-auto w-full">
            {/* <div style={{
              width: 'calc(100% + 32px)',
              margin: '0 -16px 0 -16px'

            }}></div> */}

            {/* <ol className="list-inside list-decimal text-sm text-center sm:text-left font-[family-name:var(--font-angelica-serif)]">
            </ol> */}

            {children}
          </main>

          <Footer />
        </div>
      </body>
    </html>
  );
}
