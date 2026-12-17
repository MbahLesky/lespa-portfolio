import localFont from "next/font/local";
import { IBM_Plex_Mono } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import {
  buildJsonLd,
  jobTitle,
  personName,
  siteDescription,
  siteName,
  siteTitle,
} from "@/lib/seo";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const saira = localFont({
  src: "../fonts/Saira-Variable-latin.woff2",
  variable: "--font-heading",
  weight: "400 600",
  style: "normal",
  display: "swap",
  preload: true,
  fallback: ["system-ui", "sans-serif"],
});

const ibmPlexSans = localFont({
  src: "../fonts/IBMPlexSans-Variable-latin.woff2",
  variable: "--font-body",
  weight: "400 500",
  style: "normal",
  display: "swap",
  preload: true,
  fallback: ["system-ui", "sans-serif"],
});

// Small labels only (eyebrows, step numbers). Never body copy or buttons.
const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  authors: [{ name: personName, url: siteUrl }],
  creator: personName,
  publisher: personName,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  keywords: [
    "Mbah Lesky",
    "Lespa",
    "Lespa portfolio",
    "graphic designer Cameroon",
    "brand identity designer Cameroon",
    "logo design Bamenda",
    "web developer Cameroon",
    "software engineer Cameroon",
    "Flutter developer Cameroon",
    "Next.js developer Cameroon",
    "UI UX designer Cameroon",
    "frontend developer Cameroon",
    "creative technologist",
    "digital creative studio",
    "Lesky Mbah",
    "Lexa",
    "Lexa AI",
    "Lexa for Lespa",
    "Lespa AI assistant",
  ],
  category: "Design & Development",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "profile",
    firstName: "Mbah",
    lastName: "Lesky",
    username: "iamlespa",
    url: siteUrl,
    siteName,
    title: siteTitle,
    description: siteDescription,
    locale: "en_US",
    images: [
      {
        url: "/global_assets/lespa_pic1.webp",
        width: 1200,
        height: 1200,
        alt: `${personName} (${siteName}) — ${jobTitle}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    creator: "@iamlespa",
    images: ["/global_assets/lespa_pic1.webp"],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION || undefined,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0e1110" },
    { media: "(prefers-color-scheme: light)", color: "#f6f2ea" },
  ],
};

/**
 * Dark-first, with a light mode from the header toggle (next-themes sets the
 * `dark` / `light` class on <html>). The footer lives here rather than in the
 * page so it persists across every route.
 */
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${saira.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`} suppressHydrationWarning>
      <head>
        <meta name="p:domain_verify" content="9b933d88d227782861da74726ca75f3d" />
        {/* Structured data — who this is, what the site is, and the work on it.
            Built from the same content modules the page renders, so it cannot
            describe something the page does not say. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()) }}
        />
      </head>
      <body className="bg-background font-body text-content antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-6 focus:z-50 focus:rounded-md focus:bg-surface focus:px-6 focus:py-4 focus:text-body-sm focus:text-content"
        >
          Skip to content
        </a>
        <ThemeProvider>
          {children}
          <SiteFooter />
        </ThemeProvider>
        <Analytics />
        {/* Lexa for Lespa: the AI assistant chat bubble, served from ai.iamlespa.com. */}
        <Script src="https://ai.iamlespa.com/widget.js" data-api="https://ai.iamlespa.com" strategy="lazyOnload" />
      </body>
    </html>
  );
}
