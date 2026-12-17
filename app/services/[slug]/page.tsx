import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getServiceBySlug, getAllServiceSlugs, SERVICES } from "@/lib/services";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import Header from "@/components/header";
import Footer from "@/components/Footer";

const SITE_URL = "https://fixrightnashville.com";
const PHONE_HREF = "tel:+16152439032";
const PHONE_DISPLAY = "(615) 243-9032";
const TRUST_LINE = "Licensed & insured · Free estimates · Open 7 days, 8 AM – 6 PM";

export async function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    metadataBase: new URL(SITE_URL),
    title: service.title,
    description: service.metaDescription,
    keywords: service.keywords,
    openGraph: {
      title: service.title,
      description: service.metaDescription,
      url: `${SITE_URL}/services/${service.slug}`,
      siteName: "FixRight",
      locale: "en_US",
      type: "website",
      images: [
        {
          url: `${SITE_URL}${service.imageSrc}`,
          width: 1200,
          height: 630,
          alt: service.alt,
        },
      ],
    },
    alternates: {
      canonical: `${SITE_URL}/services/${service.slug}`,
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = service.relatedServices
    .map((slug) => SERVICES.find((s) => s.slug === slug))
    .filter(Boolean);

  return (
    <div className="bg-[#f6f1eb] font-sans">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-[#ae7b46] py-22">
          <div className="container mx-auto px-8 lg:px-16">
            <RevealOnScroll>
              <h1 className="uppercase text-white text-center pb-8 text-5xl font-semibold">
                {service.title.split(" | ")[0]}
              </h1>
            </RevealOnScroll>
            <RevealOnScroll delay={0.2}>
              <p className="text-center text-white/90 text-lg max-w-2xl mx-auto leading-relaxed">
                {service.metaDescription}
              </p>
            </RevealOnScroll>
            <RevealOnScroll delay={0.3}>
              <p className="text-center text-white text-sm md:text-base uppercase tracking-wide mt-6">
                {TRUST_LINE}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                <a
                  href={PHONE_HREF}
                  className="inline-block px-8 py-3 text-lg uppercase font-medium bg-white text-black hover:bg-black hover:text-white transition duration-400 text-center"
                >
                  Call {PHONE_DISPLAY}
                </a>
                <Link
                  href="/#contact"
                  className="inline-block px-8 py-3 text-lg uppercase font-medium border border-white text-white hover:bg-white hover:text-black transition duration-400 text-center"
                >
                  Get a Free Quote
                </Link>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* Service Image */}
        <section className="py-22 container mx-auto px-8 lg:px-16">
          <RevealOnScroll>
            <div className="relative w-full h-96 overflow-hidden">
              <Image
                src={service.imageSrc}
                alt={service.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 90vw"
                priority
              />
            </div>
          </RevealOnScroll>
        </section>

        {/* Main Content */}
        <section className="py-22 container mx-auto px-8 lg:px-16">
          <div className="space-y-8">
            {service.content.split("\n\n").map((paragraph, idx) => {
              const trimmed = paragraph.trim();
              if (!trimmed) return null;

              if (trimmed.startsWith("# ")) {
                return (
                  <RevealOnScroll key={idx}>
                    <h2 className="uppercase text-gray-950 text-4xl font-semibold mt-8 first:mt-0">
                      {trimmed.slice(2)}
                    </h2>
                  </RevealOnScroll>
                );
              }
              if (trimmed.startsWith("## ")) {
                return (
                  <RevealOnScroll key={idx}>
                    <h3 className="text-2xl font-semibold text-gray-950 mt-6">
                      {trimmed.slice(3)}
                    </h3>
                  </RevealOnScroll>
                );
              }
              if (trimmed.startsWith("- ")) {
                const items = trimmed.split("\n").filter((l) => l.trim().startsWith("- "));
                return (
                  <RevealOnScroll key={idx}>
                    <ul className="space-y-3">
                      {items.map((item, i) => (
                        <li key={i} className="text-gray-500 leading-relaxed text-lg flex gap-3">
                          <span className="text-[#ae7b46] font-bold flex-shrink-0 mt-1">•</span>
                          <span>{item.slice(2).trim().replace(/\*\*/g, "")}</span>
                        </li>
                      ))}
                    </ul>
                  </RevealOnScroll>
                );
              }
              return (
                <RevealOnScroll key={idx}>
                  <p className="text-gray-500 leading-relaxed text-lg">
                    {trimmed.replace(/\*\*/g, "")}
                  </p>
                </RevealOnScroll>
              );
            })}
          </div>
        </section>

        {/* Gallery */}
        {service.gallery && service.gallery.length > 0 && (
          <section className="pb-22 container mx-auto px-8 lg:px-16">
            <RevealOnScroll>
              <h2 className="uppercase text-gray-950 text-center pb-12 text-4xl font-semibold">
                Gallery
              </h2>
            </RevealOnScroll>
            {/* Masonry columns keep each photo's natural aspect ratio (before/after labels stay visible) */}
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
              {service.gallery.map((src, idx) => (
                <RevealOnScroll key={src}>
                  <div className="mb-4 break-inside-avoid">
                    <Image
                      src={src}
                      alt={`${service.title.split(" | ")[0]} — photo ${idx + 1}`}
                      width={0}
                      height={0}
                      className="w-full h-auto"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </section>
        )}

        {/* CTA Section */}
        <section className="bg-[#161615] py-22">
          <div className="container mx-auto px-8 lg:px-16 text-center">
              <RevealOnScroll>
                <h2 className="uppercase text-white text-4xl font-semibold mb-6">
                  Ready to get started?
                </h2>
              </RevealOnScroll>
              <RevealOnScroll delay={0.2}>
                <p className="text-white/80 text-lg leading-relaxed mb-10">
                  Contact us today for a free quote on your{" "}
                  <span className="font-semibold">
                    {service.title.split(" | ")[0].split(" in ")[0].toLowerCase()}
                  </span>
                  {" "}project.
                </p>
              </RevealOnScroll>
              <RevealOnScroll delay={0.3}>
                <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
                  <a
                    href={PHONE_HREF}
                    className="inline-block px-8 py-3 text-lg uppercase font-medium bg-white text-black hover:bg-[#ae7b46] hover:text-white transition duration-400"
                  >
                    Call {PHONE_DISPLAY}
                  </a>
                  <Link
                    href="/#contact"
                    className="inline-block px-8 py-3 text-lg uppercase font-medium border border-white text-white hover:bg-white hover:text-black transition duration-400"
                  >
                    Get a Free Quote
                  </Link>
                </div>
              </RevealOnScroll>
          </div>
        </section>

        {/* Related Services */}
        {relatedServices.length > 0 && (
          <section className="bg-[#edeae1] py-22">
            <div className="container mx-auto px-8 lg:px-16">
              <RevealOnScroll>
                <h2 className="uppercase text-gray-950 text-center pb-16 text-5xl font-semibold">
                  Other Services
                </h2>
              </RevealOnScroll>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {relatedServices.map((relService) => (
                  <RevealOnScroll key={relService!.slug}>
                    <Link
                      href={`/services/${relService!.slug}`}
                      className="block p-8 bg-white hover:shadow-md transition-all duration-300 group h-full"
                    >
                      <h3 className="text-xl font-semibold text-gray-950 mb-3 group-hover:text-[#ae7b46] transition">
                        {relService!.title.split(" | ")[0]}
                      </h3>
                      <p className="text-gray-500 mb-6 leading-relaxed text-base">
                        {relService!.shortDescription}
                      </p>
                      <span className="text-[#ae7b46] font-semibold inline-flex items-center group-hover:translate-x-1 transition">
                        Learn More →
                      </span>
                    </Link>
                  </RevealOnScroll>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
