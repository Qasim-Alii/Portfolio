import type { Metadata, Viewport } from "next";
import { Inter_Tight, Instrument_Serif, JetBrains_Mono } from "next/font/google";

import "./globals.css";
import { ThemeProvider } from "./provider";
import ChunkErrorHandler from "@/components/ChunkErrorHandler";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { TransitionProvider } from "@/components/providers/TransitionProvider";
import { Nav } from "@/components/site/Nav";
import { Cursor } from "@/components/site/Cursor";
import { SiteFooter } from "@/components/site/SiteFooter";

const sans = Inter_Tight({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const title = "Qasim Ali — Full-Stack JavaScript & AI Engineer";
const description =
  "Full-stack JavaScript developer with 4+ years of production experience across MERN and Next.js — building RAG pipelines, MCP tool servers and AI-powered products.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  icons: { icon: "/QasimAli-logo.png" },
  openGraph: { type: "website", title, description, siteName: "Qasim Ali" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0B",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sans.variable} ${serif.variable} ${mono.variable}`}
    >
      <body className="font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
          disableTransitionOnChange
        >
          <ChunkErrorHandler />
          <SmoothScroll>
            <TransitionProvider>
              <a href="#main" className="skip-link">
                Skip to content
              </a>
              <Nav />
              <main id="main" className="relative overflow-x-clip">
                {children}
              </main>
              <SiteFooter />
              <Cursor />
              <div
                aria-hidden
                className="grain pointer-events-none fixed inset-0 z-[70] opacity-[0.035]"
              />
            </TransitionProvider>
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
