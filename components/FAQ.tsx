import React from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import ScrollButton from "./ui/ScrollButton";
import RevealOnScroll from "./ui/RevealOnScroll";

function FAQ() {
  return (
    <section className="py-22 bg-[#edeae1]" id="faq">
      <RevealOnScroll>
        <div className="container mx-auto px-8 lg:px-16 flex flex-col lg:flex-row gap-8  justify-between">
          <div>
            <h2 className="uppercase text-gray-950 text-5xl font-semibold">
              Answering
              <span className="">
                {" "}
                <br /> your questions
              </span>
            </h2>
            <p className="text-xl text-gray-600 my-4">
              Got more questions? Send us your enquiry below
            </p>

            <ScrollButton variant="ghost" id="contact">
              get in touch
            </ScrollButton>
          </div>

          <Accordion
            type="single"
            collapsible
            defaultValue="servives"
            className="lg:w-2xl w-full "
          >
            <AccordionItem value="servives">
              <AccordionTrigger className="text-lg">
                What services do you offer?
              </AccordionTrigger>
              <AccordionContent className="text-base">
                We handle a wide range of handyman services including drywall
                repair, painting, furniture assembly, TV mounting, door and
                window repairs, and general home maintenance.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="area">
              <AccordionTrigger className="text-lg">
                Do you work in the Nashville area?
              </AccordionTrigger>
              <AccordionContent className="text-base">
                Yes! We proudly serve Nashville and nearby areas. If you’re
                unsure whether we cover your location, feel free to contact us.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="quote">
              <AccordionTrigger className="text-lg">
                How do I get a quote?
              </AccordionTrigger>
              <AccordionContent className="text-base">
                Just give us a call, send a text, or fill out the contact form.
                We’ll discuss your project and provide a clear, upfront
                estimate.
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
        </div>
      </RevealOnScroll>
    </section>
  );
}

export default FAQ;
