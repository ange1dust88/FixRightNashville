import ScrollButton from "./ui/ScrollButton";
import AnimationAppear from "./ui/Animation";
import Image from "next/image";

function Hero() {
  return (
    <section
      className="relative h-screen flex justify-center items-center"
      id="hero"
    >
      <div className="z-1 bg-gray-900 absolute h-full w-full opacity-30"></div>
      <div className="z-2">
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
