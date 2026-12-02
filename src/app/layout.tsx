import "@uigovpe/styles";
import "./globals.css";

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Image from "next/image";
import { PrimeReactProvider } from "primereact/api";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sua Ideia | Perpart",
  description: "Envie sua ideia para a equipe de Tecnologia e Inovação da Perpart.",
  icons: { icon: { url: "/logo.svg", type: "image/svg+xml" } },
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
          <header className="border-b border-slate-200 bg-white text-primary">
            <div className="mx-auto flex max-w-2xl items-center gap-3 px-4 py-4">
              <Image
                src="/logo%20sem%20a%20luz.svg"
                alt="Perpart"
                width={40}
                height={33}
                className="h-auto shrink-0"
              />
              <span className="text-base font-semibold">Sua Ideia</span>
            </div>
          </header>
          <main className="flex-1 px-4 py-8">{children}</main>
        </PrimeReactProvider>
      </body>
    </html>
  );
}
