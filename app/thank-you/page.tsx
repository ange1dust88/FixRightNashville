import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import Header from "@/components/header";
import Footer from "@/components/Footer";
import AnimationAppear from "@/components/ui/Animation";

export const metadata: Metadata = {
  title: "Thank You | FixRight Handyman Services Nashville",
  description:
    "Thank you for contacting FixRight. Our team will get back to you shortly about your handyman service request in Nashville, TN.",
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: "https://fixrightnashville.com/thank-you",
  },
};

export default function ThankYou() {
  return (
    <div className="bg-[#f6f1eb] font-sans">
      <Script
        id="conversion-tracking"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            gtag('event', 'conversion', {
              'send_to': 'AW-18126446248/ZZxoCL7f28EcEKi9rsND'
            });
          `
        }}
      />
      <Header />
      <main>
        <section className="min-h-screen flex justify-center items-center bg-[#ae7b46] px-6 py-32">
          <div className="text-center text-white max-w-2xl">
            <AnimationAppear>
              <h1 className="text-4xl md:text-6xl lg:text-7xl uppercase font-semibold mb-6 text-shadow-2xl whitespace-normal wrap-break-word">
                Thank You <br /> for Your Request!
              </h1>
            </AnimationAppear>

            <AnimationAppear delay={0.3}>
              <p className="text-base md:text-lg lg:text-xl mb-10 text-white/90 text-balance">
                We have received your message and will get back to you shortly
                to discuss your handyman project in Nashville.
              </p>
            </AnimationAppear>

            <AnimationAppear delay={0.6}>
              <Link
                href="/"
                className="inline-block border border-white text-white px-8 py-3 text-lg font-medium uppercase hover:bg-white hover:text-black transition duration-400"
              >
                Back to Home
              </Link>
            </AnimationAppear>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
