import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GameStore",
  description: "Sistema de Gestión de Videojuegos",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100">
        <header className="bg-slate-900/90 border-b border-slate-800 backdrop-blur-sm text-white shadow">
          <nav className="mx-auto max-w-5xl flex flex-wrap items-center justify-between gap-2 px-4 py-3 sm:py-4">
            <Link href="/" className="flex items-center gap-2 sm:gap-2.5 group shrink-0">
              <div className="flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-blue-600/15 border border-blue-500/20">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="text-base sm:text-lg font-bold text-slate-100 group-hover:text-white transition-colors">GameStore</span>
            </Link>
            <div className="flex gap-3 sm:gap-4">
              <Link href="/videojuegos" className="text-sm sm:text-base text-slate-400 hover:text-slate-100 transition-colors">
                Videojuegos
              </Link>
              <Link href="/clientes" className="text-sm sm:text-base text-slate-400 hover:text-slate-100 transition-colors">
                Clientes
              </Link>
              <Link href="/alquileres" className="text-sm sm:text-base text-slate-400 hover:text-slate-100 transition-colors">
                Alquileres
              </Link>
            </div>
          </nav>
        </header>
        <main className="flex-1 mx-auto w-full max-w-5xl px-4 py-8 min-h-[calc(100vh-73px)]">{children}</main>
      </body>
    </html>
  );
}
