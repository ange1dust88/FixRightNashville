import Image from "next/image";
import RevealOnScroll from "./ui/RevealOnScroll";

function AboutUs() {
  return (
    <section className="py-22 container mx-auto px-8 lg:px-16" id="about-us">
      <RevealOnScroll>
        <h2 className="uppercase text-gray-950 text-center pb-16 text-5xl font-semibold">
          Why FixRight is Right for You
        </h2>
      </RevealOnScroll>

      <div className="flex flex-col gap-16">
        <RevealOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-16">
            <div className="max-w-lg">
              <h3 className="text-gray-950 font-semibold mb-4 text-4xl text-balance">
                Need a reliable handyman in Nashville?
              </h3>
              <p className="text-gray-500 leading-relaxed text-lg ">
                FixRight provides professional handyman services you can trust.
                We show up on time, work efficiently, and make sure every repair
                is done right.
              </p>
            </div>
            <div className="relative w-full h-96 justify-self-end">
              <Image
                src="/about-us1.jpg"
                alt="Professional handyman repairing a home in Nashville, TN"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </RevealOnScroll>

        <RevealOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-16">
            <div className="max-w-lg order-1 md:order-2">
              <h3 className="text-gray-950 font-semibold mb-4 text-4xl text-balance">
                Looking for help with home or apartment repairs?
              </h3>
              <p className="text-gray-500 leading-relaxed text-lg">
                Our services are perfect for homeowners, renters, landlords, and
                property managers who need fast and dependable repairs.
              </p>
            </div>

            <div className="relative w-full h-96 justify-self-end order-2 md:order-1">
              <Image
                src="/about-us2.jpg"
                alt="Handyman performing apartment repair and maintenance work"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </RevealOnScroll>

        <RevealOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-16">
            <div className="max-w-lg">
              <h3 className="text-gray-950 font-semibold mb-4 text-4xl text-balance">
                Want quality work without the hassle?
              </h3>
              <p className="text-gray-500 leading-relaxed text-lg">
                We focus on clear communication, attention to detail, and
                quality results — so you don’t have to worry about the job.
              </p>
            </div>
            <div className="relative w-full h-96 justify-self-end">
              <Image
                src="/about-us3.jpg"
                alt="Quality home repair and finishing work by FixRight handyman"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

export default AboutUs;
