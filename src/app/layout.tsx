import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import { baseUrl, business, siteUrl } from "../../content/business";
import { Footer } from "../components/layout/Footer";
import { Header } from "../components/layout/Header";
import { MobileBar } from "../components/layout/MobileBar";
import { JsonLd } from "../components/ui/JsonLd";
import { Logo } from "../components/ui/Logo";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  // Stays out of search engines until the official site address is configured at launch.
  robots: siteUrl ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#061b38" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG" className={`${inter.variable} ${manrope.variable}`} data-scroll-behavior="smooth">
      <body id="top">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2">
          Skip to content
        </a>
        <Header logo={<Logo />} />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: business.name,
            url: baseUrl,
            logo: new URL("/images/brand/logo-mark.png", baseUrl).toString(),
            image: new URL("/images/brand/share.jpg", baseUrl).toString(),
            slogan: business.tagline,
            description: business.description,
            telephone: business.phones.map((p) => p.e164),
            address: {
              "@type": "PostalAddress",
              streetAddress: business.address.street,
              addressLocality: business.address.area,
              addressRegion: business.address.state,
              addressCountry: "NG",
            },
          }}
        />
      </body>
    </html>
  );
}
