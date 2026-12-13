import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { DeferredOverlays } from "@/components/deferred-overlays";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { MainLayout } from "@/components/layout/main-layout";
import { FaviconManager } from "@/components/favicon-manager";
import { Footer } from "@/components/layout/footer";
import { PwaRegister } from "@/components/pwa-register";
import { CommandMenuLoader } from "@/components/command-menu-loader";
import { JsonLd } from "@/components/json-ld";
import {
  AUTHOR_NAME,
  createPersonJsonLd,
  DEFAULT_OG_IMAGE,
  PERSON_ID,
  SITE_URL,
  TWITTER_HANDLE,
  WEBSITE_ID,
} from "@/lib/seo";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-jetbrains-mono",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      ...createPersonJsonLd(SITE_URL),
      "@context": undefined,
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: "Alagappan P Portfolio",
      description:
        "Java Full Stack Developer specializing in scalable microservices, Redis caching, and distributed systems.",
      publisher: {
        "@id": PERSON_ID,
        "@type": "Person",
        name: AUTHOR_NAME,
      },
      inLanguage: "en-US",
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Alagappan P | Java Full Stack Developer",
    template: "%s | Alagappan P",
  },
  description:
    "Java Full Stack Developer specializing in scalable microservices. Reduced API latency by 40% • Built systems serving 1M+ devices.",
  alternates: {
    canonical: SITE_URL,
    types: {
      "application/rss+xml": `${SITE_URL}/rss.xml`,
    },
  },
  icons: {
    icon: [
      { media: '(prefers-color-scheme: light)', url: '/favicon/light/favicon.ico', href: '/favicon/light/favicon.ico' },
      { media: '(prefers-color-scheme: dark)', url: '/favicon/dark/favicon.ico', href: '/favicon/dark/favicon.ico' },
    ],
  },
  openGraph: {
    title: "Alagappan P | Java Full Stack Developer",
    description: "Java Full Stack Developer — 40% API Latency Reduction • 1M+ Devices Powered • 3+ Years Experience",
    url: SITE_URL,
    siteName: "Alagappan P Portfolio",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Alagappan P — Java Full Stack Developer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alagappan P | Java Full Stack Developer",
    description: "Full-Stack Java Developer — 40% API Latency Reduction • 1M+ Devices Powered",
    images: [DEFAULT_OG_IMAGE],
    creator: TWITTER_HANDLE,
  },
};

const IS_DEV = process.env.NODE_ENV !== "production";
const CSP_CONTENT = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "form-action 'self' mailto:",
  `script-src 'self' 'unsafe-inline'${IS_DEV ? " 'unsafe-eval'" : ""} https://giscus.app`,
  "style-src 'self' 'unsafe-inline' https://giscus.app",
  "font-src 'self'",
  "img-src 'self' data: https://github.com https://avatars.githubusercontent.com https://placehold.co",
  "connect-src 'self' https://api.github.com https://giscus.app",
  "frame-src 'self' https://giscus.app",
].join("; ");

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta httpEquiv="Content-Security-Policy" content={CSP_CONTENT} />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
      </head>
      <body className={`${inter.className} ${inter.variable} ${jetbrainsMono.variable}`}>
        <JsonLd data={jsonLd} />
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
          themes={["light", "dark", "abyss", "paper"]}
        >
          <FaviconManager />
          <CommandMenuLoader />
          <MainLayout footer={<Footer />}>{children}</MainLayout>
          <PwaRegister />
          <DeferredOverlays />
        </ThemeProvider>
      </body>
    </html>
  );
}
