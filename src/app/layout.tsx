import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "PocketPay — Consumer Money Transfer",
  description: "Fast, transparent USD to ETB consumer remittance.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-slate-100 text-slate-900 antialiased">
        <Header senderName="Alex Morgan" />
        <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-6">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
