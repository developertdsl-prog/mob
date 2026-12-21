import type { Metadata, Viewport } from "next";
import { Archivo, Inter, Instrument_Serif } from "next/font/google";
import { seo, siteUrl } from "@/lib/seo";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: seo.title,
  description: seo.description,
  keywords: seo.keywords,
  applicationName: "Mob",
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
  openGraph: {
    type: "website", siteName: "Mob", locale: "en_US",
    title: seo.shareTitle, description: seo.description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Mob black car service in Philadelphia" }],
  },
  twitter: { card: "summary_large_image", title: seo.shareTitle, description: seo.description, images: ["/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${archivo.variable}`}>
      <body>{children}</body>
    </html>
  );
}
