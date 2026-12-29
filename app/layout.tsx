import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible_Mono, Atkinson_Hyperlegible_Next, Zilla_Slab } from "next/font/google";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

// Zilla Slab was drawn for Mozilla: a sturdy slab with typewriter roots, right for a builder's log.
// Atkinson Hyperlegible keeps long technical posts easy to read, and its mono matches in code.
const zilla = Zilla_Slab({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-zilla" });
const atkinson = Atkinson_Hyperlegible_Next({ subsets: ["latin"], variable: "--font-atkinson" });
const atkinsonMono = Atkinson_Hyperlegible_Mono({ subsets: ["latin"], variable: "--font-atkinson-mono", preload: false });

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
    <html lang="en" className={`${zilla.variable} ${atkinson.variable} ${atkinsonMono.variable} h-full antialiased`}>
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
          <Footer />
        </TooltipProvider>
      </body>
    </html>
  );
}
