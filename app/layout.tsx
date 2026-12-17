import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { Toaster } from "@/components/ui/sonner";
import { GTM_ID } from "@/lib/gtm";
import PhoneClickTracker from "@/components/ui/PhoneClickTracker";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://fixrightnashville.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "FixRight | Handyman Services in Nashville, TN",
  description:
    "FixRight provides professional handyman services in Nashville, TN. We specialize in home repairs, drywall, door installation, fireplace and chimney services, and general maintenance. Fast, reliable, and affordable service.",

  keywords: [
    "Handyman Nashville",
    "Handyman Services Nashville TN",
    "Home Repair Nashville",
    "Drywall Repair Nashville",
    "Door Installation Nashville",
    "Fireplace Installation Nashville",
    "Chimney Repair Nashville",
    "Small Home Repairs Nashville",
    "Local Handyman Nashville",
    "FixRight Nashville",
  ],

  openGraph: {
    title: "FixRight | Handyman Services in Nashville, TN",
    description:
      "Professional handyman services in Nashville. Home repairs, drywall, doors, fireplaces and chimneys, and general maintenance.",
    url: `${SITE_URL}/`,
    siteName: "FixRight",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/og-fixright-handyman-nashville.png`,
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
    canonical: `${SITE_URL}/`,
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
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-18126446248"
          strategy="afterInteractive"
        />
        <Script id="google-ads-conversion" strategy="afterInteractive" dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-18126446248');
          `
        }} />
        <Script
          id="local-business-schema"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "@id": `${SITE_URL}/#business`,
              name: "FixRight",
              description:
                "Professional handyman services in Nashville, TN specializing in home repairs, drywall, door installation, and general maintenance.",
              url: SITE_URL,
              telephone: "+1-615-243-9032",
              areaServed: {
                "@type": "City",
                name: "Nashville",
                "@id": "https://en.wikipedia.org/wiki/Nashville,_Tennessee",
              },
              image: `${SITE_URL}/fixright-handyman-nashville.png`,
              serviceArea: {
                "@type": "City",
                name: "Nashville, TN",
              },
              priceRange: "$",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.8",
                reviewCount: "11",
              },
            })
          }}
        />
        <Script
          id="faq-schema"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              // Keep in sync with the visible questions in components/FAQ.tsx
              mainEntity: [
                {
                  "@type": "Question",
                  name: "What services do you offer?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "We handle a wide range of handyman services including drywall repair, painting, furniture assembly, TV mounting, door and window repairs, fence and gate repair, fireplace and chimney services, and general home maintenance.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Do you work in the Nashville area?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes! We proudly serve Nashville and nearby areas. If you’re unsure whether we cover your location, feel free to contact us.",
                  },
                },
                {
                  "@type": "Question",
                  name: "How do I get a quote?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Just give us a call, send a text, or fill out the contact form. We’ll discuss your project and provide a clear, upfront estimate.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Are you licensed and insured?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes, FixRight is fully insured, and we take safety and quality seriously on every job.",
                  },
                },
                {
                  "@type": "Question",
                  name: "How soon can you start?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "In most cases, we can schedule your service within a few days, depending on the project and availability.",
                  },
                },
              ],
            })
          }}
        />
        {GTM_ID && (
          <Script
            id="gtm-script"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`
            }}
          />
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
        <PhoneClickTracker />
        <Toaster />
      </body>
    </html>
  );
}
