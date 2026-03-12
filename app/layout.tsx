import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";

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
  title: "FixRight | Handyman Services in Nashville, TN",
  description:
    "FixRight provides professional handyman services in Nashville, TN. We specialize in home repairs, drywall, door installation, small renovations, and general maintenance. Fast, reliable, and affordable service.",

  keywords: [
    "Handyman Nashville",
    "Handyman Services Nashville TN",
    "Home Repair Nashville",
    "Drywall Repair Nashville",
    "Door Installation Nashville",
    "Small Home Repairs Nashville",
    "Local Handyman Nashville",
    "FixRight Nashville",
  ],

  openGraph: {
    title: "FixRight | Handyman Services in Nashville, TN",
    description:
      "Professional handyman services in Nashville. Reliable home repairs, drywall, doors, and general maintenance.",
    url: "https://www.fixrightnashville.com/",
    siteName: "FixRight",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.fixrightnashville.com/og-fixright-handyman-nashville.png",
        width: 480,
        height: 480,
        alt: "FixRight Handyman Services in Nashville, TN",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
  },

  alternates: {
    canonical: "https://www.fixrightnashville.com/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta
          name="google-site-verification"
          content="Ec3S6slqzc1pCMiRUxbG8bfK0LjnD7xfOfTSu5E9aaE"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
