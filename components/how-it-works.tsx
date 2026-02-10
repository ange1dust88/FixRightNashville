import React from "react";
import Step from "./ui/Step";
import RevealOnScroll from "./ui/RevealOnScroll";

function HowItWorks() {
  return (
    <section id="services" className="bg-[#edeae1] py-22">
      <div className=" container mx-auto px-8 lg:px-16">
        <RevealOnScroll>
          <h2 className="uppercase text-gray-950 text-center pb-16 text-5xl font-semibold">
            how <span className="">it works</span>
          </h2>
        </RevealOnScroll>

        <RevealOnScroll>
          <div className="relative grid grid-cols-1 md:grid-cols-4 lg:gap-0 gap-16">
            <Step
              step="1"
              title="Contact Us"
              description="Call, text or submit a form and tell us what you need."
              iconPath="M160.2 25C152.3 6.1 131.7-3.9 112.1 1.4l-5.5 1.5c-64.6 17.6-119.8 80.2-103.7 156.4 37.1 175 174.8 312.7 349.8 349.8 76.3 16.2 138.8-39.1 156.4-103.7l1.5-5.5c5.4-19.7-4.7-40.3-23.5-48.1l-97.3-40.5c-16.5-6.9-35.6-2.1-47 11.8l-38.6 47.2C233.9 335.4 177.3 277 144.8 205.3L189 169.3c13.9-11.3 18.6-30.4 11.8-47L160.2 25z"
            />

            <Step
              step="2"
              title="Get a Quote"
              description="We assess the job and provide a clear, honest estimate."
              iconPath="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"
            />

            <Step
              step="3"
              title="We Do the Job"
              description="Our professionals arrive on time and get the work done right."
              iconPath="M200 48l112 0c4.4 0 8 3.6 8 8l0 40-128 0 0-40c0-4.4 3.6-8 8-8zm-56 8l0 40-80 0C28.7 96 0 124.7 0 160l0 96 512 0 0-96c0-35.3-28.7-64-64-64l-80 0 0-40c0-30.9-25.1-56-56-56L200 0c-30.9 0-56 25.1-56 56zM512 304l-192 0 0 16c0 17.7-14.3 32-32 32l-64 0c-17.7 0-32-14.3-32-32l0-16-192 0 0 112c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-112z"
            />

            <Step
              step="4"
              title="Enjoy the Result"
              description="Relax and enjoy your repaired, refreshed space."
              iconPath="M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM165.4 321.9c20.4 28 53.4 46.1 90.6 46.1s70.2-18.1 90.6-46.1c7.8-10.7 22.8-13.1 33.5-5.3s13.1 22.8 5.3 33.5C356.3 390 309.2 416 256 416s-100.3-26-129.4-65.9c-7.8-10.7-5.4-25.7 5.3-33.5s25.7-5.4 33.5 5.3zM144 208a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm192-32a32 32 0 1 1 0 64 32 32 0 1 1 0-64z"
            />
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

export default HowItWorks;
