import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Inter, Space_Mono } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { company } from "@/data/company";
import { configuredSiteUrl, siteUrl } from "@/lib/site";
import "./globals.css";

const display = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const sans = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const mono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const title = `${company.name} | Your Trusted Partner`;
const description =
  "Rock Gold Trading and Equipment Rentals Corporation provides construction equipment rentals, construction materials, and aggregates, serving projects across Luzon since 2009.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s | ${company.shortName}`,
  },
  description,
  applicationName: company.shortName,
  keywords: [
    "construction equipment rental",
    "heavy equipment rental Batangas",
    "equipment rentals Luzon",
    "construction materials",
    "aggregates supplier",
    "Batangas City",
    "Rock Gold Trading",
  ],
  ...(configuredSiteUrl ? { alternates: { canonical: "./" } } : {}),
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: "/",
    siteName: company.name,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#8e2029",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${sans.variable} ${mono.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
