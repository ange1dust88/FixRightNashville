import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import MailForm from "@/components/ui/MailForm";
import PromoBadge from "@/components/ui/PromoBadge";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

// Landing page for Google Ads fireplace campaigns. One goal: a call or a quote
// request. No site navigation on purpose; kept out of the index so it does not
// compete with /services/fireplace-chimney-services in search.

const PHONE_HREF = "tel:+16152439032";
const PHONE_DISPLAY = "(615) 243-9032";

export const metadata: Metadata = {
  title: "Fireplace Installation & Remodeling in Nashville, TN | FixRight",
  description:
    "Gas fireplace inserts, wood-to-gas conversions, stone fireplace remodels, outdoor fireplaces and chimney repair in Nashville and surrounding areas. Licensed & insured. Free estimates.",
  robots: { index: false, follow: true },
  alternates: {
    canonical: "https://fixrightnashville.com/services/fireplace-chimney-services",
  },
};

const SERVICES = [
  {
    title: "Gas Fireplaces & Inserts",
    text: "New gas fireplaces and inserts, wood-to-gas conversions, gas logs, burners, pilot and ignition repairs.",
  },
  {
    title: "Fireplace Remodeling & Stone",
    text: "Stone veneer, stacked stone and brick surrounds, custom mantels and hearths that fit your room.",
  },
  {
    title: "Outdoor Fireplaces & Fire Pits",
    text: "Custom outdoor fireplaces, gas fire features and stone fire pits for your patio or backyard.",
  },
  {
    title: "Chimney Repair & Cleaning",
    text: "Chimney repairs and rebuilds, caps, crowns, liners and flashing, sweeping and inspections.",
  },
];

const BEFORE_AFTER = [
  { src: "/fireplay/IMG_0052.PNG", alt: "Fireplace before and after gas log installation" },
  { src: "/fireplay/IMG_0053.PNG", alt: "Stone fireplace before and after gas insert installation" },
  { src: "/fireplay/IMG_0054.PNG", alt: "Fireplace firebox before and after restoration with gas logs" },
  { src: "/fireplay/IMG_0055.PNG", alt: "Painted brick fireplace before and after remodel with new surround" },
];

const WHY = [
  { title: "Licensed & insured", text: "Your home and your project are protected." },
  { title: "Free estimates", text: "A clear, upfront quote before any work starts." },
  { title: "Fast response", text: "We typically reply within 1 hour, 8 AM – 6 PM, 7 days a week." },
  {
    title: "Trusted brands",
    text: "Superior Fireplaces, Empire Comfort Systems, Peterson Real Fyre, Grand Canyon Gas Logs.",
  },
];

const STEPS = [
  { title: "Call or send the form", text: "Tell us about your fireplace. Photos help us quote faster." },
  { title: "Get your free estimate", text: "We review the job and give you a clear, honest price." },
  { title: "Enjoy your fireplace", text: "We install on schedule and leave the space clean." },
];

function CallButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={PHONE_HREF}
      className={`inline-block px-8 py-3 text-lg uppercase font-medium bg-white text-black hover:bg-black hover:text-white transition duration-400 text-center ${className}`}
    >
      Call {PHONE_DISPLAY}
    </a>
  );
}

export default function FireplaceInstallationLanding() {
  return (
    <div className="bg-[#f6f1eb] font-sans">
      {/* Minimal header: logo + phone only */}
      <header className="absolute top-0 w-full z-40">
        <div className="lg:container mx-auto px-6 py-1 flex items-center justify-between h-20">
          <Link href="/" className="relative h-18 w-32" aria-label="FixRight home">
            <Image
              src="/fixright-handyman-nashville.png"
              alt="FixRight Handyman Services Nashville"
              fill
              className="object-contain"
            />
          </Link>
          <a
            href={PHONE_HREF}
            className="text-white font-semibold text-lg hover:text-white/80 transition"
          >
            {PHONE_DISPLAY}
          </a>
        </div>
      </header>

      <main>
        {/* Hero with the form on the first screen */}
        <section className="relative">
          <Image
            src="/fireplay/IMG_0056.PNG"
            alt="Gas fireplace with natural stone surround installed in a Nashville home"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gray-950/65" />

          <div className="relative z-10 container mx-auto px-6 lg:px-16 pt-28 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="text-white">
              <PromoBadge text="Christmas Sale −25% on fireplace services" />
              <h1 className="uppercase font-semibold text-4xl md:text-5xl lg:text-6xl mt-6 mb-6 text-balance">
                Fireplace Installation & Remodeling in Nashville
              </h1>
              <p className="text-lg md:text-xl text-white/90 mb-6 text-balance">
                Gas inserts, wood-to-gas conversions, stone surrounds and outdoor
                fireplaces — installed by a local, licensed and insured team.
              </p>
              <ul className="space-y-2 mb-8 text-base md:text-lg">
                <li>✓ Licensed &amp; insured</li>
                <li>✓ Free, upfront estimates</li>
                <li>✓ Open 7 days, 8 AM – 6 PM</li>
                <li>✓ Nashville and surrounding areas</li>
              </ul>
              <CallButton />
            </div>

            <div id="quote" className="bg-[#f6f1eb] p-6 md:p-10 shadow-xl scroll-mt-24">
              <h2 className="uppercase text-2xl md:text-3xl font-semibold mb-2 text-gray-950">
                Get a Free Quote
              </h2>
              <p className="text-gray-600 mb-8">
                Tell us about your fireplace project. We typically respond within
                1 hour during business hours.
              </p>
              <MailForm />
            </div>
          </div>
        </section>

        {/* What we do */}
        <section className="py-22 container mx-auto px-8 lg:px-16">
          <RevealOnScroll>
            <h2 className="uppercase text-gray-950 text-center pb-12 text-4xl md:text-5xl font-semibold">
              What We Do
            </h2>
          </RevealOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((s) => (
              <RevealOnScroll key={s.title}>
                <div className="bg-white p-8 h-full">
                  <h3 className="text-xl font-semibold text-gray-950 mb-3">{s.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{s.text}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </section>

        {/* Before / after */}
        <section className="pb-22 container mx-auto px-8 lg:px-16">
          <RevealOnScroll>
            <h2 className="uppercase text-gray-950 text-center pb-12 text-4xl md:text-5xl font-semibold">
              Before &amp; After
            </h2>
          </RevealOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BEFORE_AFTER.map((img) => (
              <RevealOnScroll key={img.src}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={0}
                  height={0}
                  className="w-full h-auto"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </RevealOnScroll>
            ))}
          </div>
          <div className="flex justify-center mt-10">
            <a
              href="#quote"
              className="inline-block px-8 py-3 text-lg uppercase font-medium border border-black text-black hover:bg-black hover:text-white transition duration-400"
            >
              Get a Free Quote
            </a>
          </div>
        </section>

        {/* Why FixRight */}
        <section className="bg-[#edeae1] py-22">
          <div className="container mx-auto px-8 lg:px-16">
            <RevealOnScroll>
              <h2 className="uppercase text-gray-950 text-center pb-12 text-4xl md:text-5xl font-semibold">
                Why FixRight
              </h2>
            </RevealOnScroll>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {WHY.map((w) => (
                <RevealOnScroll key={w.title}>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-950 mb-2 uppercase">{w.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{w.text}</p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        <Testimonials />

        {/* How it works */}
        <section className="bg-[#edeae1] py-22">
          <div className="container mx-auto px-8 lg:px-16">
            <RevealOnScroll>
              <h2 className="uppercase text-gray-950 text-center pb-12 text-4xl md:text-5xl font-semibold">
                How It Works
              </h2>
            </RevealOnScroll>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {STEPS.map((s, i) => (
                <RevealOnScroll key={s.title}>
                  <div className="text-center">
                    <div className="mx-auto mb-4 w-14 h-14 rounded-full bg-black text-white flex items-center justify-center text-xl font-semibold">
                      {i + 1}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-950 mb-2 uppercase">{s.title}</h3>
                    <p className="text-gray-600 max-w-xs mx-auto">{s.text}</p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-[#ae7b46] py-22">
          <div className="container mx-auto px-8 lg:px-16 text-center text-white">
            <RevealOnScroll>
              <h2 className="uppercase text-4xl md:text-5xl font-semibold mb-6">
                Ready for a new fireplace?
              </h2>
              <p className="text-lg text-white/90 mb-10">
                Call now or request a free quote — we serve Nashville and surrounding areas.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <CallButton />
                <a
                  href="#quote"
                  className="inline-block px-8 py-3 text-lg uppercase font-medium border border-white text-white hover:bg-white hover:text-black transition duration-400"
                >
                  Get a Free Quote
                </a>
              </div>
            </RevealOnScroll>
          </div>
        </section>
      </main>

      <Footer />

      {/* Sticky call bar on mobile */}
      <a
        href={PHONE_HREF}
        className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-black text-white text-center py-4 text-lg font-semibold uppercase"
      >
        Call {PHONE_DISPLAY}
      </a>
      <div className="lg:hidden h-14" aria-hidden="true" />
    </div>
  );
}
