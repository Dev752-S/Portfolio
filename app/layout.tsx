import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://sdhevatamil.example.com"),
  title: {
    default: "S.DHEVATAMIL — Cyber Security Developer Portfolio",
    template: "%s | S.DHEVATAMIL",
  },
  description:
    "Cybersecurity developer portfolio showcasing secure web applications, security research, and full-stack development projects. Built with a security-first mindset.",
  keywords: [
    "cybersecurity",
    "developer",
    "portfolio",
    "web security",
    "full-stack",
    "Next.js",
    "React",
    "TypeScript",
  ],
  authors: [{ name: "S.DHEVATAMIL" }],
  creator: "S.DHEVATAMIL",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "S.DHEVATAMIL — Cyber Security Developer Portfolio",
    description:
      "Cybersecurity developer portfolio showcasing secure web applications, security research, and full-stack development projects.",
    siteName: "S.DHEVATAMIL Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "S.DHEVATAMIL — Cyber Security Developer Portfolio",
    description:
      "Cybersecurity developer portfolio showcasing secure web applications, security research, and full-stack development projects.",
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
};

import ClickSpark from "@/components/ui/ClickSpark";
import { LoadingScreen } from "@/components/ui/LoadingScreen";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;700&family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans antialiased">
        <LoadingScreen />
        <ScrollProgress />
        <Header />
        <ClickSpark
          sparkColor="#2563eb"
          sparkSize={12}
          sparkRadius={22}
          sparkCount={12}
          duration={450}
        >
          <div className="flex-1">{children}</div>
        </ClickSpark>
        <Footer />
      </body>
    </html>
  );
}
