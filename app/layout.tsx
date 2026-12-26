import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const display = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
const site = process.env.NEXT_PUBLIC_SITE_URL || "https://lazylifestyle.com";
export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: "Lazy Lifestyle — Lazy at being posh. Lazy about being lazy.", template: "%s | Lazy Lifestyle" },
  description: "A lifestyle publication for living well, laughing loudly, and doing it your way.",
  openGraph: { type: "website", title: "Lazy Lifestyle", description: "Editorial posh meets unapologetic chaos.", siteName: "Lazy Lifestyle" },
  robots: { index: true, follow: true }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const adsense = process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT_ID;
  return <html lang="en"><body className={`${display.variable} ${sans.variable}`}>
    {adsense && <Script async strategy="afterInteractive" src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsense}`} crossOrigin="anonymous" />}
    <a className="sr-only focus:not-sr-only" href="#main">Skip to content</a>
    <Navbar /><main id="main">{children}</main><Footer />
  </body></html>;
}
