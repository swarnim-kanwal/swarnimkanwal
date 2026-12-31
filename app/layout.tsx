import type { Metadata, Viewport } from "next";
import { Figtree, Gabarito } from "next/font/google";
import { person, siteUrl } from "@/content/site";
import "./globals.css";

const display = Gabarito({ subsets: ["latin"], variable: "--font-gabarito" });
const body = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

const title = "Swarnim Kanwal, frontend developer and integration engineer";
const description =
  "Portfolio of Swarnim Kanwal: client websites, sign-in and payment flows, and API integrations, from design to launch.";

export const metadata: Metadata = {
  // origin only: Next adds the /swarnimkanwal base path to generated URLs itself
  metadataBase: new URL(new URL(siteUrl).origin),
  title,
  description,
  authors: [{ name: person.name, url: siteUrl }],
  alternates: { canonical: siteUrl },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: person.name,
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${body.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
