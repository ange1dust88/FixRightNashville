import React from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

function FAQ() {
  return (
    <section className="py-32 container mx-auto px-8 lg:px-16">
      <h2 className="uppercase text-gray-950 text-center pb-20 text-5xl font-semibold">
        Frequently Asked <span className="text-rose-500">Questions</span>
      </h2>

      <Accordion
        type="single"
        collapsible
        defaultValue="servives"
        className="max-w-2xl mx-auto"
      >
        <AccordionItem value="servives">
          <AccordionTrigger className="text-lg">
            What services do you offer?
          </AccordionTrigger>
          <AccordionContent className="text-base">
            We handle a wide range of handyman services including drywall
            repair, painting, furniture assembly, TV mounting, door and window
            repairs, and general home maintenance.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="area">
          <AccordionTrigger className="text-lg">
            Do you work in the Nashville area?
          </AccordionTrigger>
          <AccordionContent className="text-base">
            Yes! We proudly serve Nashville and nearby areas. If you’re unsure
            whether we cover your location, feel free to contact us.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="quote">
          <AccordionTrigger className="text-lg">
            How do I get a quote?
          </AccordionTrigger>
          <AccordionContent className="text-base">
            Just give us a call, send a text, or fill out the contact form.
            We’ll discuss your project and provide a clear, upfront estimate.
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="insurence">
          <AccordionTrigger className="text-lg">
            Are you licensed and insured?
          </AccordionTrigger>
          <AccordionContent className="text-base">
            Yes, FixRight is fully insured, and we take safety and quality
            seriously on every job.
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="time">
          <AccordionTrigger className="text-lg">
            How soon can you start?
          </AccordionTrigger>
          <AccordionContent className="text-base">
            In most cases, we can schedule your service within a few days,
            depending on the project and availability.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </section>
  );
}

export default FAQ;
