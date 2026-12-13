import type { Metadata } from "next";
import { Geist, Geist_Mono, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "./home/Navbar";
import Script from "next/script";
import AnalyticsClicks from "./components/AnalyticsClicks";

const editorial = Cormorant_Garamond({
  variable: "--font-editorial",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tap & Toast Mobile Bar",
  description: "Mobile bar service for weddings, parties, and private events.",
  icons: {
    icon: [
      { url: "/favicon-v3-16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-v3-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-v3-48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-v3-96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon-v3.svg", sizes: "any", type: "image/svg+xml" }
    ],
    apple: "/apple-touch-icon.png"
  },
  manifest: "/site.webmanifest"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script id="admin-analytics-privacy" strategy="beforeInteractive">
          {`if (window.location.pathname === '/dashboard' || window.location.pathname.startsWith('/dashboard/') || window.location.pathname === '/admin' || window.location.pathname.startsWith('/admin/')) {
            window['ga-disable-G-0QB3Z0F1WQ'] = true;
          }`}
        </Script>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${editorial.variable} antialiased`}
      >
        <Navbar />
        {children}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-0QB3Z0F1WQ"
          strategy="afterInteractive"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
        >
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-0QB3Z0F1WQ');
          `}
        </Script>
        <AnalyticsClicks />
      </body>
    </html>
  );
}
