import type { Metadata } from "next";
import { Cormorant_Garamond, Cormorant_SC, Lato } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/tarotcana/Header";
import { Footer } from "@/components/tarotcana/Footer";
import { LiveChatWidget } from "@/components/tarotcana/LiveChatWidget";

const cormorantSC = Cormorant_SC({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant-sc",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-garamond",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tarotcana | Intuitive Tarot Readings Online by Lydia Laboy",
  description:
    "Intuitive tarot readings online by Lydia Laboy, a Certified Trusted Tarot Advisor. Personal, honest, judgment-free guidance via Zoom and email, nationwide.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorantSC.variable} ${cormorantGaramond.variable} ${lato.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#F9F3EA] font-editorial text-[#0B2A23] antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <LiveChatWidget />
      </body>
    </html>
  );
}
