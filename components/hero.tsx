import React from "react";
import ScrollButton from "./ui/ScrollButton";
import HeroTitle from "./ui/HeroTitle";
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
        <HeroTitle />
        <AnimationAppear delay={1.1}>
          <p className="text-center text-base text-balance md:text-lg lg:text-xl text-shadow-2xl text-gray-100">
            Personalized repair solutions for your home, fast and hassle-free,
            with guaranteed quality.
          </p>
        </AnimationAppear>

        <AnimationAppear delay={1.3}>
          <ScrollButton id="contact" variant="white">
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
