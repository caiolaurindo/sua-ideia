import "@uigovpe/styles";
import "./globals.css";

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { PrimeReactProvider } from "primereact/api";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sugira uma ideia | Hub de Inovação",
  description: "Envie sua ideia para o Hub de Inovação.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={inter.className}>
      <head>
        <meta name="referrer" content="no-referrer" />
      </head>
      <body className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        <PrimeReactProvider value={{ hideOverlaysOnDocumentScrolling: false }}>
          <header className="bg-hub-gradient text-white">
            <div className="mx-auto flex max-w-2xl items-center gap-3 px-4 py-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15 text-lg font-bold">
                H
              </span>
              <span className="text-base font-semibold">Hub de Inovação</span>
            </div>
          </header>
          <main className="flex-1 px-4 py-8">{children}</main>
        </PrimeReactProvider>
      </body>
    </html>
  );
}
