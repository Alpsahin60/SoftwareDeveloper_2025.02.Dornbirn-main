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
  title: "Mondial — World Explorer",
  description: "Browse countries, populations, and geography from around the world. Built with Next.js 15 and server components.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <nav className="sticky top-0 z-50 border-b border-gray-800 bg-gray-950/80 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <Link href="/" className="text-xl font-bold tracking-tight text-white">
              Mondial
            </Link>
            <div className="flex gap-6 text-sm">
              <Link href="/" className="text-gray-400 transition hover:text-white">
                Home
              </Link>
              <Link href="/country" className="text-gray-400 transition hover:text-white">
                Countries
              </Link>
            </div>
          </div>
        </nav>
        <main className="mx-auto max-w-6xl px-6">{children}</main>
      </body>
    </html>
  );
}
