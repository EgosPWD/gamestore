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
      <body className="min-h-full flex flex-col bg-zinc-50">
        <header className="bg-gray-900 text-white shadow">
          <nav className="mx-auto max-w-5xl flex items-center justify-between px-4 py-4">
            <Link href="/" className="text-xl font-bold hover:text-gray-300 transition-colors">
              GameStore
            </Link>
            <div className="flex gap-4">
              <Link href="/videojuegos" className="hover:text-gray-300 transition-colors">
                Videojuegos
              </Link>
              <Link href="/clientes" className="hover:text-gray-300 transition-colors">
                Clientes
              </Link>
              <Link href="/alquileres" className="hover:text-gray-300 transition-colors">
                Alquileres
              </Link>
            </div>
          </nav>
        </header>
        <main className="flex-1 mx-auto w-full max-w-5xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
