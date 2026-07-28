import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { ThemeProvider } from "@/components/shared/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const SITE_URL = "https://localconnect.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Local Connect — Discover Local. Support Local.",
    template: "%s | Local Connect",
  },
  description:
    "India's marketplace for local businesses and artisans. Find nearby shops, handmade products, and trusted local services near you.",
  keywords: [
    "local businesses India",
    "artisan marketplace",
    "handmade products India",
    "local services near me",
    "shop local India",
  ],
  authors: [{ name: "Local Connect" }],
  creator: "Local Connect",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Local Connect",
    title: "Local Connect — Discover Local. Support Local.",
    description:
      "India's marketplace for local businesses and artisans. Find nearby shops, handmade products, and trusted local services near you.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Local Connect" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Local Connect — Discover Local. Support Local.",
    description: "India's marketplace for local businesses and artisans.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${GeistSans.variable} ${GeistMono.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          {children}
          <Toaster richColors position="top-center" />
        </ThemeProvider>
      </body>
    </html>
  );
}
