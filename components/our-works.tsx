"use client";
import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import OurWorksCard from "./ui/OurWorksCard";
import Autoplay from "embla-carousel-autoplay";
import RevealOnScroll from "./ui/RevealOnScroll";

function OurWorks() {
  return (
    <div className="py-22 container mx-auto px-8 lg:px-16" id="portfolio">
      <RevealOnScroll>
        <h2 className="uppercase text-gray-950 text-center pb-16 text-5xl font-semibold">
          see <span className="text-rose-500">Our Works</span>
        </h2>
      </RevealOnScroll>

      <RevealOnScroll>
        <Carousel
          className="w-full"
          opts={{
            align: "center",
            slidesToScroll: 1,
          }}
          plugins={[
            Autoplay({
              delay: 6000,
            }),
          ]}
        >
          <CarouselContent className="-ml-4">
            <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3 ">
              <OurWorksCard
                title="Garden"
                images={["services-4.jpg", "services-4.jpg", "services-4.jpg"]}
              />
            </CarouselItem>

            <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3 ">
              <OurWorksCard
                title="Door Repair"
                images={["services-3.jpg", "services-3.jpg"]}
              />
            </CarouselItem>

            <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3 ">
              <OurWorksCard
                title="Door Repair"
                images={["services-3.jpg", "services-3.jpg"]}
              />
            </CarouselItem>

            <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3 ">
              <OurWorksCard
                title="Door Repair"
                images={["services-3.jpg", "services-3.jpg"]}
              />
            </CarouselItem>

            <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3 ">
              <OurWorksCard
                title="Door Repair"
                images={["services-3.jpg", "services-3.jpg"]}
              />
            </CarouselItem>
          </CarouselContent>

          <CarouselPrevious className="absolute -top-8 left-0" />
          <CarouselNext className="absolute -top-8 left-16" />
        </Carousel>
      </RevealOnScroll>
    </div>
  );
}

export default OurWorks;
