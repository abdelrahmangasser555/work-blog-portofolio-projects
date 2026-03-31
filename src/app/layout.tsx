import type { Metadata } from "next";
import { Geist, Geist_Mono, Archivo_Black, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ConditionalFooter } from "@/components/layout/conditional-footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const display = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AG — Build. Ship. Own.",
  description:
    "Abdelrahman Gasser — Entrepreneur, builder, and product owner. Open-source solutions for developers who ship.",
  keywords: ["developer", "portfolio", "open source", "AWS", "SaaS", "tools"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${display.variable} ${mono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full bg-black text-white">
        {children}
        <ConditionalFooter />
      </body>
    </html>
  );
}
