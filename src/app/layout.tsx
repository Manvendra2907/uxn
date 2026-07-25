import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "DropKart.in | India's Smart Dropshipping Store",
    template: "%s | DropKart.in",
  },
  description:
    "Shop viral smart gadgets, home & kitchen essentials, and car accessories with Cash on Delivery across 20,000+ Indian PIN codes. Up to 70% OFF + Free Express Shipping.",
  keywords: [
    "indian dropshipping",
    "smart gadgets india",
    "cash on delivery",
    "home kitchen tools",
    "car accessories india",
    "wireless earbuds india",
    "buy online india cod",
  ],
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"
  ),
  openGraph: {
    title: "DropKart.in | Viral Smart Gadgets & Everyday Essentials",
    description:
      "Up to 70% OFF + Extra 10% Prepaid Discount. Fast 3-5 days delivery across India. COD Available.",
    type: "website",
    locale: "en_IN",
    siteName: "DropKart India",
  },
  twitter: {
    card: "summary_large_image",
    title: "DropKart.in | India's Smart Dropshipping Store",
    description: "Shop viral gadgets with COD across India. Huge discounts!",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
