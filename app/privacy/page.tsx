import type { Metadata } from "next";
import Header from "@/components/header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | FixRight Nashville",
  description:
    "Privacy Policy for FixRight Nashville handyman services. Learn how we collect, use, and protect your personal information.",
  alternates: { canonical: "https://www.fixrightnashville.com/privacy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <div className="bg-[#f6f1eb] font-sans">
      <Header solid />
      <main>
        <section className="pt-32 pb-22 container mx-auto px-8 lg:px-16">
          <div>
            <h1 className="uppercase text-gray-950 text-4xl md:text-5xl font-semibold mb-2 text-balance">
              Privacy Policy
            </h1>
            <p className="text-sm text-gray-500 mb-12">
              Last updated: May 23, 2026
            </p>

            <div className="space-y-10 text-gray-700 text-lg leading-relaxed">
              <section>
                <h2 className="uppercase text-gray-950 text-2xl font-semibold mb-4">
                  1. Who we are
                </h2>
                <p>
                  FixRight is a handyman service operating in Nashville, TN.
                  This policy explains how we handle information collected
                  through our website fixrightnashville.com.
                </p>
              </section>

              <section>
                <h2 className="uppercase text-gray-950 text-2xl font-semibold mb-4">
                  2. Information we collect
                </h2>
                <p>
                  When you submit our contact form, we collect your name, email
                  address, phone number, the message you write, and any photos
                  you choose to attach. We do not collect this information
                  unless you voluntarily provide it.
                </p>
                <p className="mt-4">
                  We use Google Tag Manager and Google Analytics to understand
                  how visitors use the site (pages viewed, buttons clicked,
                  traffic sources). This data is aggregated and does not
                  personally identify you.
                </p>
              </section>

              <section>
                <h2 className="uppercase text-gray-950 text-2xl font-semibold mb-4">
                  3. How we use your information
                </h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>To respond to your service request or quote inquiry.</li>
                  <li>
                    To improve our website and understand which marketing
                    channels bring us customers.
                  </li>
                  <li>To comply with legal obligations if required.</li>
                </ul>
                <p className="mt-4">
                  We do not sell your personal information. We do not share it
                  with third parties except service providers we use to operate
                  the site (Resend for email delivery, Vercel for hosting,
                  Google for analytics).
                </p>
              </section>

              <section>
                <h2 className="uppercase text-gray-950 text-2xl font-semibold mb-4">
                  4. Cookies and tracking
                </h2>
                <p>
                  We use cookies for analytics and to remember your preferences.
                  You can disable cookies in your browser settings, but parts
                  of the site may stop working as expected.
                </p>
              </section>

              <section>
                <h2 className="uppercase text-gray-950 text-2xl font-semibold mb-4">
                  5. Your rights
                </h2>
                <p>
                  You can ask us to access, update, or delete your personal
                  information at any time. Email{" "}
                  <a
                    href="mailto:fixrightnashville@gmail.com"
                    className="underline text-gray-950 hover:text-black"
                  >
                    fixrightnashville@gmail.com
                  </a>{" "}
                  and we will respond within a reasonable timeframe.
                </p>
              </section>

              <section>
                <h2 className="uppercase text-gray-950 text-2xl font-semibold mb-4">
                  6. Data retention
                </h2>
                <p>
                  We keep contact-form submissions for as long as needed to
                  fulfil the original purpose (responding to your inquiry and
                  completing any related work), then delete them.
                </p>
              </section>

              <section>
                <h2 className="uppercase text-gray-950 text-2xl font-semibold mb-4">
                  7. Changes to this policy
                </h2>
                <p>
                  We may update this policy from time to time. Material changes
                  will be reflected by updating the &ldquo;Last updated&rdquo;
                  date at the top of this page.
                </p>
              </section>

              <section>
                <h2 className="uppercase text-gray-950 text-2xl font-semibold mb-4">
                  8. Contact
                </h2>
                <p>
                  Questions about this policy? Email{" "}
                  <a
                    href="mailto:fixrightnashville@gmail.com"
                    className="underline text-gray-950 hover:text-black"
                  >
                    fixrightnashville@gmail.com
                  </a>{" "}
                  or call{" "}
                  <a
                    href="tel:+14706297525"
                    className="underline text-gray-950 hover:text-black"
                  >
                    +1 470 629 7525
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
