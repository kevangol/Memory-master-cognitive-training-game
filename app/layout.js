import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default:
      "Memory Master Pro - Advanced Cognitive Training & Memory Enhancement",
    template: "%s | Memory Master Pro",
  },
  description:
    "Boost your cognitive abilities with Memory Master Pro - an advanced memory training game featuring 4 difficulty levels, performance tracking, and proven memory techniques. Train your brain and improve focus, concentration, and memory retention.",
  keywords: [
    "memory training",
    "cognitive training",
    "brain games",
    "memory improvement",
    "focus training",
    "concentration games",
    "memory exercises",
    "brain training",
    "cognitive enhancement",
    "memory techniques",
    "mental fitness",
    "memory cards",
    "matching game",
    "brain workout",
    "memory boost",
    "cognitive skills",
    "memory practice",
    "brain health",
    "memory development",
    "cognitive performance",
  ],
  authors: [{ name: "Kevan Gol", url: "https://kevangol.com" }],
  creator: "Kevan Gol",
  publisher: "Memory Master Pro",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://memory-master-pro.vercel.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "Memory Master Pro - Advanced Cognitive Training & Memory Enhancement",
    description:
      "Boost your cognitive abilities with Memory Master Pro - an advanced memory training game featuring 4 difficulty levels, performance tracking, and proven memory techniques.",
    url: "https://memory-master-pro.vercel.app",
    siteName: "Memory Master Pro",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Memory Master Pro - Brain Training Game",
        type: "image/jpeg",
      },
      {
        url: "/og-image-square.jpg",
        width: 1200,
        height: 1200,
        alt: "Memory Master Pro - Cognitive Training",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Memory Master Pro - Advanced Memory Training Game",
    description:
      "Train your brain with 4 difficulty levels, performance tracking, and proven memory techniques. Boost cognitive abilities and improve focus!",
    site: "@MemoryMasterPro",
    creator: "@kevangol",
    images: [
      {
        url: "/twitter-image.jpg",
        alt: "Memory Master Pro - Brain Training Game",
        width: 1200,
        height: 630,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code", // Replace with actual verification code
    yandex: "your-yandex-verification-code", // Replace with actual verification code
    bing: "your-bing-verification-code", // Replace with actual verification code
  },
  category: "games",
  classification: "Educational Game",
  referrer: "origin-when-cross-origin",
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32", type: "image/x-icon" },
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
    ],
    apple: [{ url: "/favicon.ico", sizes: "180x180", type: "image/x-icon" }],
    other: [
      {
        rel: "mask-icon",
        url: "/favicon.ico",
        color: "#4f46e5",
      },
    ],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Memory Master Pro",
  },
  other: {
    "mobile-web-app-capable": "yes",
    "application-name": "Memory Master Pro",
    "msapplication-TileColor": "#4f46e5",
    "msapplication-config": "/browserconfig.xml",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#6366f1" },
    { media: "(prefers-color-scheme: dark)", color: "#4f46e5" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Additional SEO and performance meta tags */}
        <meta name="language" content="English" />
        <meta name="revisit-after" content="7 days" />
        <meta name="distribution" content="global" />
        <meta name="rating" content="general" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta
          name="format-detection"
          content="telephone=no, address=no, email=no"
        />

        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        {/* DNS prefetch for performance */}
        <link rel="dns-prefetch" href="https://kevangol.com" />

        {/* Security headers */}
        <meta
          httpEquiv="Content-Security-Policy"
          content="default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; script-src 'self' 'unsafe-eval' 'unsafe-inline';"
        />
        <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
        <meta httpEquiv="X-Frame-Options" content="DENY" />
        <meta httpEquiv="X-XSS-Protection" content="1; mode=block" />
        <meta
          httpEquiv="Referrer-Policy"
          content="strict-origin-when-cross-origin"
        />

        {/* Structured Data will be added in page component */}
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
