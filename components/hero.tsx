import React from "react";
import ScrollButton from "./ui/ScrollButton";

function Hero() {
  return (
    <div className="relative h-screen flex justify-center items-center">
      <div className="z-1 bg-gray-900 absolute h-full w-full opacity-30"></div>
      <div className="z-2">
        <h1 className="text-white text-4xl md:text-6xl lg:text-7xl xl:text-8xl uppercase font-semibold text-center mb-2 text-shadow-2xl">
          FixRight{" "}
          <span className="text-rose-500">
            Handyman <br /> Service
          </span>{" "}
          in Nashville
        </h1>
        <p className="text-center text-base text-balance md:text-lg lg:text-xl text-shadow-2xl text-gray-100">
          Personalized repair solutions for your home, fast and hassle-free,
          with guaranteed quality.
        </p>

        <ScrollButton id="contact" variant="white">
          Get Free Estimate
        </ScrollButton>
      </div>
      <img
        src="heroImg.jpg"
        alt="hero"
        className=" absolute h-full w-full object-cover"
      />
    </div>
  );
}

export default Hero;
