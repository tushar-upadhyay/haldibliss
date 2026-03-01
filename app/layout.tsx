import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import AuthSessionSync from "@/components/auth/AuthSessionSync";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HaldiBliss — The Golden Path to Wellness",
  description:
    "Discover ancient Ayurvedic secrets of Haldi, Shilajit & healing elixirs for daily bliss. 100% organic, farm-to-table wellness products.",
  keywords: ["turmeric", "haldi", "ayurveda", "wellness", "shilajit", "organic"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${inter.variable} font-body antialiased`}>
        <AuthSessionSync />
        {children}
      </body>
    </html>
  );
}
