import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Manrope for cinematic headlines
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Arockiadass D | Creative Technologist & XR Director",
  description: "Portfolio of Arockiadass D - Expert in Real-Time Worlds, XR, AI Pipelines & 3D Visualization.",
  keywords: ["XR", "Creative Technologist", "3D Visualization", "Real-time", "Digital Twins", "Unreal Engine", "Web3"],
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://arockiadass.com'),
  openGraph: {
    title: "Arockiadass D | Creative Technologist",
    description: "Bridging Human Imagination & Digital Reality.",
    url: "https://arockiadass.com",
    siteName: "Arockiadass D Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arockiadass D",
    description: "Digital Twin Architect & XR Director",
  },
};

import Cursor from "@/components/ui/Cursor";
import ScrollProgress from "@/components/ui/ScrollProgress";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.variable} ${manrope.variable} bg-background text-foreground antialiased selection:bg-accent selection:text-black`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            // ... existing schema ...
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Arockiadass D",
            })
          }}
        />
        <ScrollProgress />
        <Cursor />
        {children}
      </body>
    </html>
  );
}
