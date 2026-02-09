import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import OurWorksCard from "./ui/OurWorksCard";

function OurWorks() {
  return (
    <div className="py-32 container mx-auto px-8 lg:px-16 ">
      <h2 className="uppercase text-gray-950 text-center pb-16 text-5xl font-semibold">
        see <span className="text-rose-500">Our Works</span>
      </h2>

      <Carousel
        className="w-full"
        opts={{
          loop: true,
          align: "start",
          slidesToScroll: 1,
        }}
      >
        <CarouselContent className="">
          <CarouselItem className="basis-1/1 md:basis-1/2 lg:basis-1/3">
            <OurWorksCard
              title="Garden"
              images={["services-4.jpg", "services-4.jpg", "services-4.jpg"]}
            />
          </CarouselItem>

          <CarouselItem className="basis-1/1 md:basis-1/2 lg:basis-1/3">
            <OurWorksCard
              title="Door Repair"
              images={["services-3.jpg", "services-3.jpg"]}
            />
          </CarouselItem>

          <CarouselItem className="basis-1/1 md:basis-1/2 lg:basis-1/3">
            <OurWorksCard
              title="Door Repair"
              images={["services-3.jpg", "services-3.jpg"]}
            />
          </CarouselItem>

          <CarouselItem className="basis-1/1 md:basis-1/2 lg:basis-1/3">
            <OurWorksCard
              title="Door Repair"
              images={["services-3.jpg", "services-3.jpg"]}
            />
          </CarouselItem>

          <CarouselItem className="basis-1/1 md:basis-1/2 lg:basis-1/3">
            <OurWorksCard
              title="Door Repair"
              images={["services-3.jpg", "services-3.jpg"]}
            />
          </CarouselItem>
        </CarouselContent>
      </Carousel>
    </div>
  );
}

export default OurWorks;
