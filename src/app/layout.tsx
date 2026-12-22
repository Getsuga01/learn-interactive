import type { Metadata, Viewport } from "next";
import { Inter, Poppins, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { GSAPProvider } from "@/components/GSAPProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  preload: true,
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  preload: true,
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Nexus Learn — Interactive Learning Platform",
    template: "%s | Nexus Learn",
  },
  description: "Master new skills with interactive lessons, gamified progress tracking, and a vibrant community of learners.",
  keywords: ["learning", "education", "courses", "interactive", "gamification", "skill development"],
  authors: [{ name: "Getsuga01" }],
  creator: "Getsuga01",
  publisher: "Nexus Learn",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nexus-learn.vercel.app",
    siteName: "Nexus Learn",
    title: "Nexus Learn — Interactive Learning Platform",
    description: "Master new skills with interactive lessons, gamified progress tracking, and a vibrant community.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Nexus Learn Platform" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexus Learn — Interactive Learning Platform",
    description: "Master new skills with interactive lessons and gamified progress tracking.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f0eb" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1612" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-background font-sans antialiased grid-bg">
        <GSAPProvider>
          <Providers>{children}</Providers>
        </GSAPProvider>
      </body>
    </html>
  );
}