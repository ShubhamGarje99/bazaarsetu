import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { DemoBadge } from "@/components/shared/DemoBadge";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BazaarSetu — Hyperlocal Marketplace",
  description: "Connecting local trust with digital speed. Shop from neighbourhood stores delivered in minutes.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="overflow-x-clip">
      <body className={`${inter.className} overflow-x-clip antialiased`}>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <DemoBadge />
      </body>
    </html>
  );
}
