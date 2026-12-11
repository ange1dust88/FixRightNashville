import ScrollButton from "./ui/ScrollButton";
import AnimationAppear from "./ui/Animation";
import Image from "next/image";
import { ArrowDown } from "lucide-react";

function Hero() {
  return (
    <section
      className="relative h-screen flex justify-center items-center"
      id="hero"
    >
      <div className="z-1 bg-gray-900 absolute h-full w-full opacity-30"></div>
      <div className="z-2">
        <AnimationAppear>
          <ScrollButton
            id="services"
            variant="promo"
            event="promo_click"
            eventParams={{ location: "hero", promo: "fireplace_christmas_sale" }}
          >
            <span className="bg-[#ae7b46] px-2 py-0.5 text-xs md:text-sm font-semibold uppercase tracking-wide">
              New
            </span>
            <span className="uppercase font-medium">Fireplace installation</span>
            <span className="font-semibold">Christmas Sale −25%</span>
            <ArrowDown
              aria-hidden="true"
              className="size-4 md:size-5 animate-bounce"
            />
          </ScrollButton>
        </AnimationAppear>
        <AnimationAppear>
          <h1 className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl uppercase font-semibold text-center mb-2 text-shadow-2xl text-white whitespace-normal wrap-break-word">
            FixRight Handyman <br />
            Service in Nashville
          </h1>
        </AnimationAppear>
        <AnimationAppear delay={0.3}>
          <p className="text-center text-base text-balance md:text-lg lg:text-xl text-shadow-2xl text-gray-100">
            Personalized repair solutions for your home, fast and hassle-free,
            with guaranteed quality.
          </p>
        </AnimationAppear>

        <AnimationAppear delay={0.6}>
          <ScrollButton
            id="contact"
            variant="white"
            event="lead_cta_click"
            eventParams={{ location: "hero" }}
          >
            Get Free Estimate
          </ScrollButton>
        </AnimationAppear>
      </div>
      <Image
        src="/heroImg.jpg"
        alt="Professional handyman services in Nashville by FixRight"
        fill
        priority
        className=" absolute h-full w-full object-cover"
      />
    </section>
  );
}

export default Hero;
