import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { Toaster } from "@/components/ui/sonner";
import { GTM_ID } from "@/lib/gtm";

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
        <Script
          id="ld-localbusiness"
          type="application/ld+json"
          strategy="beforeInteractive"
        >
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HomeAndConstructionBusiness",
            name: "FixRight Nashville",
            image:
              "https://www.fixrightnashville.com/og-fixright-handyman-nashville.png",
            url: "https://www.fixrightnashville.com",
            telephone: "+1-470-629-7525",
            email: "fixrightnashville@gmail.com",
            priceRange: "$$",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Nashville",
              addressRegion: "TN",
              addressCountry: "US",
            },
            areaServed: { "@type": "City", name: "Nashville" },
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                  "Sunday",
                ],
                opens: "08:00",
                closes: "18:00",
              },
            ],
            sameAs: ["https://www.instagram.com/__fixrightnashville__"],
          })}
        </Script>
        {GTM_ID && (
          <Script id="gtm-script" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
          </Script>
        )}
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {GTM_ID && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        {children}
        <Toaster />
      </body>
    </html>
  );
}
