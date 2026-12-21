import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Guia React & Next.js",
  description:
    "Mini site sobre transpilação TS para JS, React puro com Vite e arquitetura do framework Next.js.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900 antialiased">
        {/* Passagem de props para o Header */}
        <Header titulo="Guia React & Next.js" />

        <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-10">
          {children}
        </main>

        {/* Passagem de props para o Footer */}
        <Footer autor="Eduardo Coelho" ano={2026} />
      </body>
    </html>
  );
}