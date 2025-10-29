import type { Metadata } from "next";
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

export const metadata: Metadata = {
  metadataBase: new URL("https://agentic-6c820348.vercel.app"),
  title: "Mila Frame — Video Editor & Storyteller",
  description:
    "Award-winning video editor crafting cinematic narratives for brands, artists, and founders ready to launch boldly.",
  keywords: [
    "video editor",
    "post-production",
    "color grading",
    "motion graphics",
    "video portfolio",
    "film editor",
    "storytelling",
  ],
  openGraph: {
    title: "Mila Frame — Cinematic Video Editing Portfolio",
    description:
      "Narrative-driven editing, color, and sound craft for launch campaigns, music videos, and brand stories.",
    url: "https://agentic-6c820348.vercel.app",
    siteName: "Mila Frame Studio",
    images: [
      {
        url: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1600&q=80",
        width: 1600,
        height: 900,
        alt: "Editing suite with timeline interface and cinematic lighting",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mila Frame — Video Editor & Storyteller",
    description:
      "Premium post-production partner for brands and artists seeking cinematic storytelling and high-performing campaigns.",
    images: [
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1600&q=80",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
