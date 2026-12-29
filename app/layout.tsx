import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import Navbar from "./components/Navbar";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", preload: false });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage" });

const SITE_URL = "https://sammajayi.xyz";
const SITE_TITLE = "Samuel Ajayi";
const SITE_DESCRIPTION =
  "Samuel Ajayi is a software engineer building in DeFi, privacy, and the broader Web3 ecosystem with Solidity, JavaScript, and Rust.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Samuel Ajayi",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Samuel Ajayi",
    "Software Engineer",
    "Frontend Developer",
    "Frontend Engineer",
    "Full Stack Developer",
    "Smart Contract Developer",
    "Solidity",
    "Rust",
    "Anchor",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Web3",
    "DeFi",
    "Blockchain Developer",
    "Ethereum",
    "Solana",
    "Stellar",
    "Logos Network",
    "Midnight",
  ],
  authors: [{ name: "Samuel Ajayi", url: SITE_URL }],
  creator: "Samuel Ajayi",
  manifest: "/images/favicon_io/site.webmanifest",
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": "/api/rss",
    },
  },
  icons: {
    icon: [
      { url: "/images/favicon_io/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/images/favicon_io/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/images/favicon_io/favicon.ico" },
    ],
    apple: "/images/favicon_io/apple-touch-icon.png",
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_TITLE,
    images: [
      {
        url: "/images/samuelajayi.png",
        width: 1000,
        height: 600,
        alt: "Samuel Ajayi",
        type: "image/png",
      },
    ],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/images/samuelajayi.png"],
    creator: "@sammajayi",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#0d0d0d",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_TITLE,
  url: SITE_URL,
  jobTitle: "Software Engineer",
  description: SITE_DESCRIPTION,
  image: `${SITE_URL}/images/samuelajayi.png`,
  sameAs: [
    "https://github.com/sammajayi",
    "https://twitter.com/sammajayi",
    "https://linkedin.com/in/sammajayi",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_TITLE,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  inLanguage: "en",
  author: { "@type": "Person", name: SITE_TITLE, url: SITE_URL },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${bricolage.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground focus:outline-2 focus:outline-bright-marine"
        >
          Skip to Content
        </a>
        <TooltipProvider>
          <Navbar />
          <main id="main" className="flex-1">{children}</main>
        </TooltipProvider>
      </body>
    </html>
  );
}
