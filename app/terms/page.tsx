import type { Metadata } from "next";
import Header from "@/components/header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service | FixRight Nashville",
  description:
    "Terms of Service governing use of the FixRight Nashville website and contact form.",
  alternates: { canonical: "https://www.fixrightnashville.com/terms" },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <div className="bg-[#f6f1eb] font-sans">
      <Header solid />
      <main>
        <section className="pt-32 pb-22 container mx-auto px-8 lg:px-16">
          <div>
            <h1 className="uppercase text-gray-950 text-4xl md:text-5xl font-semibold mb-2 text-balance">
              Terms of Service
            </h1>
            <p className="text-sm text-gray-500 mb-12">
              Last updated: May 23, 2026
            </p>

            <div className="space-y-10 text-gray-700 text-lg leading-relaxed">
              <section>
                <h2 className="uppercase text-gray-950 text-2xl font-semibold mb-4">
                  1. Acceptance
                </h2>
                <p>
                  By using fixrightnashville.com you agree to these terms. If
                  you do not agree, please do not use the site.
                </p>
              </section>

              <section>
                <h2 className="uppercase text-gray-950 text-2xl font-semibold mb-4">
                  2. Services described on this site
                </h2>
                <p>
                  This website provides information about handyman services
                  offered by FixRight in Nashville, TN. Content on the site is
                  for general information only and does not constitute a
                  binding offer. Pricing, availability, and scope are confirmed
                  only after we speak with you and agree to a specific job in
                  writing.
                </p>
              </section>

              <section>
                <h2 className="uppercase text-gray-950 text-2xl font-semibold mb-4">
                  3. Contact form
                </h2>
                <p>
                  Submitting a quote request does not create a contract between
                  you and FixRight. Any work we perform is subject to a
                  separate agreement reached through phone, email, or in
                  person.
                </p>
              </section>

              <section>
                <h2 className="uppercase text-gray-950 text-2xl font-semibold mb-4">
                  4. Acceptable use
                </h2>
                <p>You agree not to:</p>
                <ul className="list-disc pl-6 space-y-2 mt-3">
                  <li>
                    Submit false, misleading, or harmful information through the
                    contact form.
                  </li>
                  <li>
                    Attempt to disrupt, probe, or gain unauthorized access to
                    the site or its infrastructure.
                  </li>
                  <li>
                    Use automated systems to flood the contact form or other
                    endpoints.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="uppercase text-gray-950 text-2xl font-semibold mb-4">
                  5. Intellectual property
                </h2>
                <p>
                  All content on this site, including text, photographs, and
                  the FixRight name and logo, is owned by FixRight or used with
                  permission. You may not copy or republish it without our
                  written consent.
                </p>
              </section>

              <section>
                <h2 className="uppercase text-gray-950 text-2xl font-semibold mb-4">
                  6. Disclaimer and limitation of liability
                </h2>
                <p>
                  The site is provided &ldquo;as is.&rdquo; To the maximum
                  extent permitted by law, FixRight is not liable for any
                  indirect, incidental, or consequential damages arising from
                  your use of the site or reliance on any information presented
                  here.
                </p>
              </section>

              <section>
                <h2 className="uppercase text-gray-950 text-2xl font-semibold mb-4">
                  7. Governing law
                </h2>
                <p>
                  These terms are governed by the laws of the State of
                  Tennessee, United States, without regard to its
                  conflict-of-law rules.
                </p>
              </section>

              <section>
                <h2 className="uppercase text-gray-950 text-2xl font-semibold mb-4">
                  8. Changes
                </h2>
                <p>
                  We may revise these terms at any time. The &ldquo;Last
                  updated&rdquo; date above reflects the most recent revision.
                  Continued use of the site after changes constitutes
                  acceptance of the updated terms.
                </p>
              </section>

              <section>
                <h2 className="uppercase text-gray-950 text-2xl font-semibold mb-4">
                  9. Contact
                </h2>
                <p>
                  Questions about these terms? Email{" "}
                  <a
                    href="mailto:fixrightnashville@gmail.com"
                    className="underline text-gray-950 hover:text-black"
                  >
                    fixrightnashville@gmail.com
                  </a>
                  .
                </p>
              </section>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
