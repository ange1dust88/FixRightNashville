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
      <div className="container mx-auto px-8 lg:px-16 flex flex-col lg:flex-row gap-20 justify-between">
        <RevealOnScroll>
          <div>
            <h2 className="uppercase text-gray-950 text-5xl font-semibold">
              Answering
              <br /> your questions
            </h2>
            <p className="text-xl text-gray-600 my-4">
              Got more questions? Send us your enquiry below
            </p>

            <ScrollButton
              variant="ghost"
              id="contact"
              event="lead_cta_click"
              eventParams={{ location: "faq" }}
            >
              get in touch
            </ScrollButton>
          </div>
        </RevealOnScroll>
        <RevealOnScroll delay={0.3}>
          <Accordion
            type="single"
            collapsible
            defaultValue="servives"
            className="lg:w-2xl w-full"
          >
            <AccordionItem value="servives" className="border-gray-400">
              <AccordionTrigger className="text-lg">
                What services do you offer?
              </AccordionTrigger>
              <AccordionContent className="text-base text-gray-600">
                We handle a wide range of handyman services including drywall
                repair, painting, furniture assembly, TV mounting, door and
                window repairs, fence and gate repair, fireplace and chimney
                services, and general home maintenance.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="area" className="border-gray-400">
              <AccordionTrigger className="text-lg">
                Do you work in the Nashville area?
              </AccordionTrigger>
              <AccordionContent className="text-base text-gray-600">
                Yes! We proudly serve Nashville and nearby areas. If you’re
                unsure whether we cover your location, feel free to contact us.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="quote" className="border-gray-400">
              <AccordionTrigger className="text-lg">
                How do I get a quote?
              </AccordionTrigger>
              <AccordionContent className="text-base text-gray-600">
                Just give us a call, send a text, or fill out the contact form.
                We’ll discuss your project and provide a clear, upfront
                estimate.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="insurence" className="border-gray-400">
              <AccordionTrigger className="text-lg">
                Are you licensed and insured?
              </AccordionTrigger>
              <AccordionContent className="text-base text-gray-600">
                Yes, FixRight is fully insured, and we take safety and quality
                seriously on every job.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="time" className="border-gray-400">
              <AccordionTrigger className="text-lg">
                How soon can you start?
              </AccordionTrigger>
              <AccordionContent className="text-base text-gray-600">
                In most cases, we can schedule your service within a few days,
                depending on the project and availability.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </RevealOnScroll>
      </div>
    </section>
  );
}

export default FAQ;
