"use client";

import MailForm from "./ui/MailForm";
import RevealOnScroll from "./ui/RevealOnScroll";
import { gtmEvent } from "@/lib/gtm";

function Contact() {
  return (
    <section className="py-22" id="contact">
      <div className="container mx-auto px-9 lg:px-16 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <RevealOnScroll>
          <div>
            <h2 className="uppercase text-5xl font-semibold mb-6">
              Still Have <br />
              Questions?
            </h2>

            <p className="text-gray-600 text-lg max-w-md">
              Leave your contact details and get a free consultation about your
              home repair or improvement project.
            </p>

            <p className="mt-4 text-sm text-gray-500 max-w-md">
              We typically respond within 1 hour during business hours
              (Mon&ndash;Sun, 8AM&ndash;6PM). Prefer to talk? Call us at{" "}
              <a
                href="tel:+14706297525"
                onClick={() =>
                  gtmEvent("phone_click", { location: "contact-section" })
                }
                className="underline text-gray-800 hover:text-black"
              >
                +1 470 629 7525
              </a>
              .
            </p>
          </div>
        </RevealOnScroll>
        <RevealOnScroll delay={0.3}>
          <MailForm />
        </RevealOnScroll>
      </div>
    </section>
  );
}

export default Contact;
