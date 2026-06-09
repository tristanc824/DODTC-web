import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "DoD Training Center — Cybersecurity Training and Certification",
    template: "%s | DoD Training Center",
  },
  description:
    "Targeted cybersecurity training and certification for military, government contractors, and civilians. In-depth exam preparation and practical training with DoDD 8140 compliance.",
  keywords: [
    "cybersecurity training",
    "CompTIA Security+",
    "DoD training",
    "military cybersecurity",
    "certification bootcamp",
    "CISSP",
    "CEH",
    "PMP",
  ],
  openGraph: {
    siteName: "DoD Training Center",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#0a0e1a] text-white antialiased">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
