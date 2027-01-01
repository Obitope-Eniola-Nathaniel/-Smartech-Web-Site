import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import { business, siteUrl } from "../../content/business";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

const title = "Solar Energy Solutions in Ikorodu, Lagos | SMARTTECHLICS";
const description =
  "Solar panels, inverters, batteries and installation for homes and businesses. Visit SMARTTECHLICS in Ikorodu or request a quote.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl ?? "http://localhost:3000"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: business.name,
    locale: "en_NG",
    type: "website",
  },
  // Stays out of search engines until a real site address is configured at launch.
  robots: siteUrl ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#061b38" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG" className={`${inter.variable} ${manrope.variable}`} data-scroll-behavior="smooth">
      <body id="top">{children}</body>
    </html>
  );
}
