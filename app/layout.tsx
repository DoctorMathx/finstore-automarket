import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import MainHeader from "@/components/layout/MainHeader";
import HeaderSpacer from "@/components/layout/HeaderSpacer";
import Footer from "@/components/layout/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://finstore-automarket.vercel.app";

// A car image served as the social-share preview when the link is shared.
const ogImage = {
  url: "/og-cover.jpg",
  width: 1200,
  height: 630,
  alt: "FinStore AutoMarket — premium vehicles for sale in Nigeria",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "FinStore AutoMarket — Buy & Sell Cars in Nigeria",
    template: "%s | FinStore AutoMarket",
  },
  description:
    "Browse thousands of verified vehicles from trusted dealers and private sellers across Nigeria. Transparent naira pricing, financing support, and inspection services.",
  keywords: [
    "buy car Nigeria", "used cars Lagos", "car dealer Abuja", "foreign used cars",
    "Toyota for sale Nigeria", "auto market Nigeria", "FinStore cars",
  ],
  openGraph: {
    title: "FinStore AutoMarket — Buy & Sell Cars in Nigeria",
    description: "Nigeria's trusted automotive marketplace. Find your perfect vehicle today.",
    type: "website",
    siteName: "FinStore AutoMarket",
    url: siteUrl,
    locale: "en_NG",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "FinStore AutoMarket — Buy & Sell Cars in Nigeria",
    description: "Nigeria's trusted automotive marketplace. Find your perfect vehicle today.",
    images: [ogImage.url],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <MainHeader />
        <HeaderSpacer />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
